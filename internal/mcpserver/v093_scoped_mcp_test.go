package mcpserver_test

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"image"
	"image/color"
	"image/jpeg"
	"net"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/modelcontextprotocol/go-sdk/mcp"

	"github.com/web-casa/divemakeup/internal/broker"
	"github.com/web-casa/divemakeup/internal/domain"
	"github.com/web-casa/divemakeup/internal/ipc"
	"github.com/web-casa/divemakeup/internal/mcpserver"
	"github.com/web-casa/divemakeup/internal/store"
)

type recordingScopedExec struct {
	mu         sync.Mutex
	actions    []domain.Action
	typedRunes int
}

func (e *recordingScopedExec) Execute(_ context.Context, act domain.Action) (domain.Outcome, error) {
	e.mu.Lock()
	defer e.mu.Unlock()
	e.actions = append(e.actions, act)
	if act.Kind == domain.ActionText {
		e.typedRunes += len([]rune(act.Text))
	}
	return domain.OutcomeSubmitted, nil
}

func (e *recordingScopedExec) ExecuteWithProgress(ctx context.Context, act domain.Action) (domain.Outcome, broker.ExecProgress, error) {
	out, err := e.Execute(ctx, act)
	runes := 0
	if act.Kind == domain.ActionText {
		runes = len([]rune(act.Text))
	}
	return out, broker.ExecProgress{DispatchedRunes: runes}, err
}

func (e *recordingScopedExec) ReleaseKey(string) error    { return nil }
func (e *recordingScopedExec) ReleaseButton(string) error { return nil }

func (e *recordingScopedExec) snapshot() (count int, typedRunes int) {
	e.mu.Lock()
	defer e.mu.Unlock()
	return len(e.actions), e.typedRunes
}

func makeMCPScopedSceneJPEG(t *testing.T, w, h int, keep image.Rectangle) []byte {
	t.Helper()
	bg := color.RGBA{R: 250, G: 190, B: 30, A: 255}
	fg := color.RGBA{R: 35, G: 215, B: 115, A: 255}
	img := image.NewRGBA(image.Rect(0, 0, w, h))
	for y := 0; y < h; y++ {
		for x := 0; x < w; x++ {
			if image.Pt(x, y).In(keep) {
				img.SetRGBA(x, y, fg)
			} else {
				img.SetRGBA(x, y, bg)
			}
		}
	}
	var buf bytes.Buffer
	if err := jpeg.Encode(&buf, img, &jpeg.Options{Quality: 92}); err != nil {
		t.Fatalf("jpeg.Encode: %v", err)
	}
	return buf.Bytes()
}

func assertMaskedObserveJPEG(t *testing.T, b64 string, label string) {
	t.Helper()
	if b64 == "" {
		t.Fatalf("%s: expected non-empty masked JPEG", label)
	}
	raw, err := base64.StdEncoding.DecodeString(b64)
	if err != nil {
		t.Fatalf("%s: base64 decode: %v", label, err)
	}
	img, err := jpeg.Decode(bytes.NewReader(raw))
	if err != nil {
		t.Fatalf("%s: jpeg decode: %v", label, err)
	}
	r, g, b, _ := img.At(40, 40).RGBA()
	if uint8(r>>8) >= 30 || uint8(g>>8) >= 40 || uint8(b>>8) >= 60 {
		t.Fatalf("%s: outside pixel (40,40) expected #0F172A mask, got RGB(%d,%d,%d)", label, r>>8, g>>8, b>>8)
	}
	ir, ig, ib, _ := img.At(800, 350).RGBA()
	if uint8(ig>>8) < 170 || uint8(ir>>8) > 90 || uint8(ib>>8) < 80 {
		t.Fatalf("%s: interior pixel (800,350) lost color, got RGB(%d,%d,%d)", label, ir>>8, ig>>8, ib>>8)
	}
}

func TestV093MCPScopedWindowLockHiDPIEndToEnd(t *testing.T) {
	const (
		physW = 2560
		physH = 1440
		encW  = 1280
		encH  = 720
	)
	lockedWin := domain.WindowIdentity{
		WindowID:             "win-notes-200",
		PID:                  5150,
		ProcessStartUnixNano: 777001,
		AppID:                "notepad.exe",
		Title:                "Meeting Notes - Private",
		Integrity:            domain.IntegrityMedium,
		Bounds:               domain.Rect{X: 1200, Y: 400, Width: 800, Height: 600},
	}
	sceneJPEG := makeMCPScopedSceneJPEG(t, encW, encH, image.Rect(600, 200, 1000, 500))
	layout := domain.CompositionLayout{
		TopologyRevision: 1,
		EncodedSize:      domain.Size{Width: encW, Height: encH},
		Tiles: []domain.DisplayTransform{
			{
				DisplayID:          "disp-win",
				Authorized:         true,
				IsPrimaryActive:    true,
				TileRect:           domain.Rect{X: 0, Y: 0, Width: encW, Height: encH},
				UnrotatedPanelSize: domain.Size{Width: physW, Height: physH},
				CropRect:           domain.Rect{X: 0, Y: 0, Width: physW, Height: physH},
				PhysicalBounds:     domain.Rect{X: 0, Y: 0, Width: physW, Height: physH},
				LogicalBounds:      domain.Rect{X: 0, Y: 0, Width: 1280, Height: 720},
				ScaleFactor:        2.0,
				RotationDegrees:    0,
			},
		},
	}

	var winMu sync.Mutex
	activeWin := lockedWin

	dir := t.TempDir()
	st, err := store.Open(filepath.Join(dir, "state.db"), "v093-mcp-test")
	if err != nil {
		t.Fatalf("store.Open: %v", err)
	}
	peer := ipc.PeerIdentity{PID: 4242, BinaryPath: "/usr/local/bin/dive-mcp"}
	sockPath := filepath.Join(dir, "b.sock")
	if len(sockPath) > 90 {
		shortDir, mkErr := os.MkdirTemp("", "dv-")
		if mkErr != nil {
			_ = st.Close()
			t.Fatalf("MkdirTemp: %v", mkErr)
		}
		t.Cleanup(func() { _ = os.RemoveAll(shortDir) })
		sockPath = filepath.Join(shortDir, "b.sock")
	}

	exec := &recordingScopedExec{}
	daemon, err := broker.NewDaemon(broker.DaemonConfig{
		SocketPath:    sockPath,
		Store:         st,
		PeerInspector: func(_ net.Conn) (ipc.PeerIdentity, error) { return peer, nil },
		BrokerConfig: broker.Config{
			SessionID: "sess-v093-mcp",
			Executor:  exec,
			Verifier: func(_ context.Context, p domain.ActionProposal) (domain.ObservationSnapshot, error) {
				winMu.Lock()
				cur := activeWin
				winMu.Unlock()
				return domain.ObservationSnapshot{
					ObservationID:          p.ObservationID,
					SessionID:              p.SessionID,
					Epoch:                  p.Epoch,
					DisplayRevision:        1,
					TargetRevision:         1,
					CapturedAt:             time.Now(),
					Layout:                 layout,
					ActiveWindow:           cur,
					EncodedJPEG:            sceneJPEG,
					WindowBoundsInPhysical: true,
				}, nil
			},
		},
	})
	if err != nil {
		_ = st.Close()
		t.Fatalf("NewDaemon: %v", err)
	}
	defer func() {
		_ = daemon.Close()
		_ = st.Close()
	}()
	daemon.Broker().SetTakeoverMonitorHealthy(true)

	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()

	// Subscribe isolated RoleApproval so L3 hard floors mint challenges instead of erroring on missing approver.
	appSecret, err := daemon.Authenticator().RegisterPrincipal("approval-v093", domain.RoleApproval, peer)
	if err != nil {
		t.Fatalf("register approval: %v", err)
	}
	appClient, err := ipc.Dial(ctx, daemon.Server().SocketPath(), "approval-v093", appSecret)
	if err != nil {
		t.Fatalf("dial approval: %v", err)
	}
	defer func() { _ = appClient.Close() }()
	if err := appClient.SubscribeApproval(ctx); err != nil {
		t.Fatalf("subscribe approval: %v", err)
	}

	mcpSecret, err := daemon.Authenticator().RegisterPrincipal("mcp-v093", domain.RoleMCP, peer)
	if err != nil {
		t.Fatalf("register mcp: %v", err)
	}
	ipcClient, err := ipc.Dial(ctx, daemon.Server().SocketPath(), "mcp-v093", mcpSecret)
	if err != nil {
		t.Fatalf("dial mcp: %v", err)
	}
	defer func() { _ = ipcClient.Close() }()

	backend, err := mcpserver.NewIPCBackend(ctx, ipcClient, 0)
	if err != nil {
		t.Fatalf("NewIPCBackend: %v", err)
	}
	defer func() { _ = backend.Close() }()

	srv, err := mcpserver.NewServer(backend)
	if err != nil {
		t.Fatalf("NewServer: %v", err)
	}
	stT, clT := mcp.NewInMemoryTransports()
	srvCtx, srvCancel := context.WithCancel(ctx)
	done := make(chan error, 1)
	go func() { done <- srv.Run(srvCtx, stT) }()
	session, err := mcp.NewClient(&mcp.Implementation{Name: "v093-host", Version: "1.0.0"}, nil).Connect(ctx, clT, nil)
	if err != nil {
		srvCancel()
		<-done
		t.Fatalf("MCP Connect: %v", err)
	}
	defer func() {
		_ = session.Close()
		srvCancel()
		<-done
	}()

	// Enable WindowLock on lockedWin and switch to RelaxedSafe tier.
	if _, err := daemon.Broker().SetWindowLock(ctx, true); err != nil {
		t.Fatalf("SetWindowLock(true): %v", err)
	}
	if err := daemon.Broker().SetApprovalTier(broker.ApprovalTierRelaxedSafe); err != nil {
		t.Fatalf("SetApprovalTier(relaxed_safe): %v", err)
	}

	leaseRes, err := session.CallTool(ctx, &mcp.CallToolParams{Name: "divemakeup_acquire_lease", Arguments: map[string]any{}})
	if err != nil || leaseRes.IsError {
		t.Fatalf("acquire lease failed: res=%+v err=%v", leaseRes, err)
	}
	var lease ipc.LeaseResponse
	rawLease, _ := json.Marshal(leaseRes.StructuredContent)
	_ = json.Unmarshal(rawLease, &lease)

	observe := func() ipc.BrokerObserveResponse {
		t.Helper()
		res, err := session.CallTool(ctx, &mcp.CallToolParams{
			Name:      "divemakeup_observe",
			Arguments: map[string]any{"include_image": true},
		})
		if err != nil || res.IsError {
			t.Fatalf("divemakeup_observe failed: res=%+v err=%v", res, err)
		}
		var out ipc.BrokerObserveResponse
		raw, _ := json.Marshal(res.StructuredContent)
		if err := json.Unmarshal(raw, &out); err != nil {
			t.Fatalf("unmarshal observe: %v", err)
		}
		return out
	}

	// 1. Initial observe returns WindowLock metadata and masked HiDPI JPEG.
	obs := observe()
	if !obs.WindowLockEnabled || obs.LockedAppLabel != "notepad.exe" || obs.Redacted {
		t.Fatalf("unexpected initial observe: %+v", obs)
	}
	assertMaskedObserveJPEG(t, obs.JPEGBase64, "initial observe")

	// 2. Routine in-window click with observe:true executes unattended and returns masked inline NextObservation.
	clickRes, err := session.CallTool(ctx, &mcp.CallToolParams{
		Name: "divemakeup_propose_action",
		Arguments: map[string]any{
			"action_id":      "v093-click-in-window",
			"session_id":     lease.SessionID,
			"epoch":          lease.Epoch,
			"observation_id": obs.ObservationID,
			"kind":           "click",
			"x":              1240,
			"y":              550,
			"observe":        true,
			"include_image":  true,
		},
	})
	if err != nil || clickRes.IsError {
		rawErr, _ := json.Marshal(clickRes.Content)
		t.Fatalf("in-window click failed: content=%s err=%v", rawErr, err)
	}
	var clickOut mcpserver.ProposeActionOutput
	rawClick, _ := json.Marshal(clickRes.StructuredContent)
	_ = json.Unmarshal(rawClick, &clickOut)
	if clickOut.ApprovalRequired || (clickOut.Outcome != "verified" && clickOut.Outcome != "submitted") {
		t.Fatalf("expected unattended click, got %+v", clickOut)
	}
	if clickOut.NextObservation == nil || !clickOut.NextObservation.WindowLockEnabled {
		t.Fatalf("expected masked inline NextObservation, got %+v", clickOut.NextObservation)
	}
	assertMaskedObserveJPEG(t, clickOut.NextObservation.JPEGBase64, "inline NextObservation after click")

	// 3. Routine in-window scroll executes unattended.
	scrollRes, err := session.CallTool(ctx, &mcp.CallToolParams{
		Name: "divemakeup_propose_action",
		Arguments: map[string]any{
			"action_id":      "v093-scroll-in-window",
			"session_id":     lease.SessionID,
			"epoch":          lease.Epoch,
			"observation_id": clickOut.NextObservation.ObservationID,
			"kind":           "scroll",
			"x":              1240,
			"y":              550,
			"delta_y":        -120,
			"observe":        true,
			"include_image":  true,
		},
	})
	if err != nil || scrollRes.IsError {
		t.Fatalf("in-window scroll failed: res=%+v err=%v", scrollRes, err)
	}
	var scrollOut mcpserver.ProposeActionOutput
	rawScroll, _ := json.Marshal(scrollRes.StructuredContent)
	_ = json.Unmarshal(rawScroll, &scrollOut)
	if scrollOut.ApprovalRequired || (scrollOut.Outcome != "verified" && scrollOut.Outcome != "submitted") {
		t.Fatalf("expected unattended scroll, got %+v", scrollOut)
	}
	if scrollOut.NextObservation == nil {
		t.Fatal("expected inline NextObservation after scroll")
	}

	// 4. Out-of-bounds click is blocked before execution.
	execCountBeforeBlocks, typedBeforeBlocks := exec.snapshot()
	oobRes, err := session.CallTool(ctx, &mcp.CallToolParams{
		Name: "divemakeup_propose_action",
		Arguments: map[string]any{
			"action_id":      "v093-oob-click",
			"session_id":     lease.SessionID,
			"epoch":          lease.Epoch,
			"observation_id": scrollOut.NextObservation.ObservationID,
			"kind":           "click",
			"x":              200,
			"y":              150,
		},
	})
	if err == nil && !oobRes.IsError {
		t.Fatalf("expected out-of-bounds click to be blocked, got %+v", oobRes)
	}

	// 5. Alt+Tab scope-escape hotkey is blocked before execution.
	obsForAltTab := observe()
	altTabRes, err := session.CallTool(ctx, &mcp.CallToolParams{
		Name: "divemakeup_propose_action",
		Arguments: map[string]any{
			"action_id":      "v093-alt-tab",
			"session_id":     lease.SessionID,
			"epoch":          lease.Epoch,
			"observation_id": obsForAltTab.ObservationID,
			"kind":           "hotkey",
			"keys":           []string{"alt", "tab"},
		},
	})
	if err == nil && !altTabRes.IsError {
		t.Fatalf("expected Alt+Tab hotkey to be blocked, got %+v", altTabRes)
	}

	// 6. L3 destructive action is escalated for approval before execution.
	obsForL3 := observe()
	l3Res, err := session.CallTool(ctx, &mcp.CallToolParams{
		Name: "divemakeup_propose_action",
		Arguments: map[string]any{
			"action_id":      "v093-l3-delete",
			"session_id":     lease.SessionID,
			"epoch":          lease.Epoch,
			"observation_id": obsForL3.ObservationID,
			"kind":           "click",
			"x":              1240,
			"y":              550,
			"summary":        "Delete all production records permanently",
		},
	})
	if err != nil || l3Res.IsError {
		t.Fatalf("L3 destructive proposal returned unexpected transport error: res=%+v err=%v", l3Res, err)
	}
	var l3Out mcpserver.ProposeActionOutput
	rawL3, _ := json.Marshal(l3Res.StructuredContent)
	_ = json.Unmarshal(rawL3, &l3Out)
	if !l3Out.ApprovalRequired {
		t.Fatalf("expected L3 destructive action to require approval, got %+v", l3Out)
	}
	if execCountAfter, typedAfter := exec.snapshot(); execCountAfter != execCountBeforeBlocks || typedAfter != typedBeforeBlocks || typedAfter != 0 {
		t.Fatalf("blocked/escalated actions must not execute (before=%d/%d after=%d/%d)", execCountBeforeBlocks, typedBeforeBlocks, execCountAfter, typedAfter)
	}

	// 7. Routine in-window text typing executes unattended after a fresh observe.
	obsForType := observe()
	typeRes, err := session.CallTool(ctx, &mcp.CallToolParams{
		Name: "divemakeup_propose_action",
		Arguments: map[string]any{
			"action_id":      "v093-type-in-window",
			"session_id":     lease.SessionID,
			"epoch":          lease.Epoch,
			"observation_id": obsForType.ObservationID,
			"kind":           "text",
			"text":           "hello",
		},
	})
	if err != nil || typeRes.IsError {
		t.Fatalf("in-window type failed: res=%+v err=%v", typeRes, err)
	}
	var typeOut mcpserver.ProposeActionOutput
	rawType, _ := json.Marshal(typeRes.StructuredContent)
	_ = json.Unmarshal(rawType, &typeOut)
	if typeOut.ApprovalRequired || (typeOut.Outcome != "verified" && typeOut.Outcome != "submitted") {
		t.Fatalf("expected unattended in-window type, got %+v", typeOut)
	}
	if _, typed := exec.snapshot(); typed != 5 {
		t.Fatalf("expected 5 typed runes, got %d", typed)
	}

	// 8. Focus drift to explorer.exe redacts observe and makes its token unusable.
	winMu.Lock()
	activeWin = domain.WindowIdentity{
		WindowID:             "win-explorer",
		PID:                  9876,
		ProcessStartUnixNano: 555002,
		AppID:                "explorer.exe",
		Title:                "C:\\Users\\Secret\\Documents",
		Integrity:            domain.IntegrityMedium,
		Bounds:               domain.Rect{X: 0, Y: 0, Width: 1200, Height: 900},
	}
	winMu.Unlock()

	driftObs := observe()
	if !driftObs.Redacted || driftObs.RedactionReason != "window_lock_focus_drifted" {
		t.Fatalf("expected window_lock_focus_drifted on observe, got %+v", driftObs)
	}
	if driftObs.ActiveWindowTitle != "[REDACTED]" || driftObs.ActiveWindowID != "" || driftObs.ActiveWindowApp != "" || driftObs.JPEGBase64 != "" {
		t.Fatalf("expected zero metadata leakage on drift observe, got %+v", driftObs)
	}
	if strings.Contains(driftObs.ActiveWindowTitle, "Secret") {
		t.Fatal("leaked drifted window title")
	}

	driftPropRes, err := session.CallTool(ctx, &mcp.CallToolParams{
		Name: "divemakeup_propose_action",
		Arguments: map[string]any{
			"action_id":      "v093-act-on-redacted",
			"session_id":     lease.SessionID,
			"epoch":          lease.Epoch,
			"observation_id": driftObs.ObservationID,
			"kind":           "click",
			"x":              1240,
			"y":              550,
		},
	})
	if err == nil && !driftPropRes.IsError {
		t.Fatalf("expected action using redacted observation token to fail closed, got %+v", driftPropRes)
	}
}
