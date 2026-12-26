package broker

import (
	"bytes"
	"context"
	"encoding/base64"
	"errors"
	"image"
	"image/color"
	"image/jpeg"
	"testing"
	"time"

	"github.com/web-casa/divemakeup/internal/domain"
	"github.com/web-casa/divemakeup/internal/ipc"
	"github.com/web-casa/divemakeup/internal/ports"
	"github.com/web-casa/divemakeup/internal/privacy"
)

func makeScopedSceneJPEG(t *testing.T, w, h int, winRect image.Rectangle, bg, fg color.RGBA) []byte {
	t.Helper()
	img := image.NewRGBA(image.Rect(0, 0, w, h))
	for y := 0; y < h; y++ {
		for x := 0; x < w; x++ {
			if image.Pt(x, y).In(winRect) {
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

func assertMaskNavy(t *testing.T, img image.Image, x, y int, label string) {
	t.Helper()
	r, g, b, _ := img.At(x, y).RGBA()
	r8, g8, b8 := uint8(r>>8), uint8(g>>8), uint8(b>>8)
	if r8 >= 30 || g8 >= 40 || b8 >= 60 {
		t.Fatalf("%s pixel (%d,%d) expected #0F172A mask, got RGB(%d,%d,%d)", label, x, y, r8, g8, b8)
	}
}

func TestV093ScopedObserveHiDPIAndRedactionGuards(t *testing.T) {
	const (
		physW = 2560
		physH = 1440
		encW  = 1280
		encH  = 720
	)
	winPhys := domain.Rect{X: 1200, Y: 400, Width: 800, Height: 600}
	// Model/encoded space is 0.5x of physical space (1280x720 for 2560x1440).
	winEnc := image.Rect(600, 200, 1000, 500)
	bgYellow := color.RGBA{R: 245, G: 210, B: 40, A: 255}
	fgTeal := color.RGBA{R: 40, G: 220, B: 120, A: 255}
	sceneJPEG := makeScopedSceneJPEG(t, encW, encH, winEnc, bgYellow, fgTeal)

	layout := domain.CompositionLayout{
		TopologyRevision: 1,
		EncodedSize:      domain.Size{Width: encW, Height: encH},
		Tiles: []domain.DisplayTransform{
			{
				DisplayID:          "disp-1",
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

	targetWin := domain.WindowIdentity{
		WindowID:             "win-notepad",
		PID:                  4100,
		ProcessStartUnixNano: 99001,
		AppID:                "notepad.exe",
		Title:                "Draft - Secret Title.txt",
		Integrity:            domain.IntegrityMedium,
		Bounds:               winPhys,
	}

	curSnap := domain.ObservationSnapshot{
		ObservationID:          "obs-src",
		SessionID:              "sess-v093",
		Epoch:                  1,
		DisplayRevision:        3,
		TargetRevision:         7,
		CapturedAt:             time.Now(),
		Layout:                 layout,
		ActiveWindow:           targetWin,
		EncodedJPEG:            sceneJPEG,
		WindowBoundsInPhysical: true,
	}

	b, err := NewSafetyBroker(Config{
		SessionID: "sess-v093",
		Executor:  &progressStubExec{},
		Verifier: func(_ context.Context, p domain.ActionProposal) (domain.ObservationSnapshot, error) {
			s := curSnap
			s.Epoch = p.Epoch
			return s, nil
		},
	})
	if err != nil {
		t.Fatalf("NewSafetyBroker: %v", err)
	}
	b.SetTakeoverMonitorHealthy(true)

	ctx := context.Background()
	mcpCaller := ipc.VerifiedPrincipal{PrincipalID: "mcp-1", Role: domain.RoleMCP}

	if _, err := b.SetWindowLock(ctx, true); err != nil {
		t.Fatalf("SetWindowLock(true): %v", err)
	}

	// 1. Valid locked HiDPI window: pixels outside physical (1200,400,800x600) are #0F172A, interior preserved.
	resp, err := b.Observe(ctx, mcpCaller, ipc.BrokerObserveRequest{IncludeImage: true})
	if err != nil {
		t.Fatalf("Observe locked: %v", err)
	}
	if !resp.WindowLockEnabled || resp.LockedWindowID != "win-notepad" || resp.LockedAppLabel != "notepad.exe" {
		t.Fatalf("unexpected lock metadata on observe response: %+v", resp)
	}
	if resp.Redacted || resp.JPEGBase64 == "" {
		t.Fatalf("expected unredacted masked JPEG, got redacted=%v reason=%q len=%d", resp.Redacted, resp.RedactionReason, len(resp.JPEGBase64))
	}
	raw, err := base64.StdEncoding.DecodeString(resp.JPEGBase64)
	if err != nil {
		t.Fatalf("base64 decode: %v", err)
	}
	img, err := jpeg.Decode(bytes.NewReader(raw))
	if err != nil {
		t.Fatalf("jpeg decode: %v", err)
	}
	assertMaskNavy(t, img, 50, 50, "top-left background")
	assertMaskNavy(t, img, 550, 350, "left-of-window background")
	assertMaskNavy(t, img, 1150, 650, "bottom-right background")
	assertMaskNavy(t, img, 800, 150, "above-window background")
	// Interior of locked window must retain distinct green/teal color.
	ir, ig, ib, _ := img.At(800, 350).RGBA()
	if uint8(ig>>8) < 170 || uint8(ir>>8) > 90 || uint8(ib>>8) < 80 {
		t.Fatalf("interior pixel (800,350) lost color: RGB(%d,%d,%d)", ir>>8, ig>>8, ib>>8)
	}

	// 2. Invalid bounds -> window_lock_bounds_unverified, cleared metadata, unusable redacted token.
	curSnap.ActiveWindow.Bounds = domain.Rect{}
	respBounds, err := b.Observe(ctx, mcpCaller, ipc.BrokerObserveRequest{IncludeImage: true})
	if err != nil {
		t.Fatalf("Observe invalid bounds: %v", err)
	}
	if !respBounds.Redacted || respBounds.RedactionReason != "window_lock_bounds_unverified" {
		t.Fatalf("expected window_lock_bounds_unverified, got %+v", respBounds)
	}
	if respBounds.ActiveWindowTitle != "[REDACTED]" || respBounds.ActiveWindowID != "" || respBounds.ActiveWindowApp != "" || respBounds.JPEGBase64 != "" {
		t.Fatalf("expected cleared metadata & image on bounds_unverified, got %+v", respBounds)
	}
	if err := b.observeTokens.Peek(respBounds.ObservationID, mcpCaller.PrincipalID, mcpCaller.Role, "sess-v093", respBounds.Epoch); !errors.Is(err, ErrObserveTokenRedacted) {
		t.Fatalf("expected ErrObserveTokenRedacted for bounds_unverified token, got %v", err)
	}

	// 3. Off-screen bounds -> window_lock_out_of_view, cleared metadata, unusable redacted token.
	curSnap.ActiveWindow.Bounds = domain.Rect{X: 3000, Y: 2000, Width: 500, Height: 400}
	respOOV, err := b.Observe(ctx, mcpCaller, ipc.BrokerObserveRequest{IncludeImage: true})
	if err != nil {
		t.Fatalf("Observe out of view: %v", err)
	}
	if !respOOV.Redacted || respOOV.RedactionReason != "window_lock_out_of_view" {
		t.Fatalf("expected window_lock_out_of_view, got %+v", respOOV)
	}
	if respOOV.ActiveWindowTitle != "[REDACTED]" || respOOV.ActiveWindowID != "" || respOOV.ActiveWindowApp != "" || respOOV.JPEGBase64 != "" {
		t.Fatalf("expected cleared metadata & image on out_of_view, got %+v", respOOV)
	}
	if err := b.observeTokens.Peek(respOOV.ObservationID, mcpCaller.PrincipalID, mcpCaller.Role, "sess-v093", respOOV.Epoch); !errors.Is(err, ErrObserveTokenRedacted) {
		t.Fatalf("expected ErrObserveTokenRedacted for out_of_view token, got %v", err)
	}

	// 4. Focus drift -> window_lock_focus_drifted, cleared title/ID/app/image, unusable redacted token.
	curSnap.ActiveWindow = domain.WindowIdentity{
		WindowID:             "win-explorer",
		PID:                  9002,
		ProcessStartUnixNano: 123456,
		AppID:                "explorer.exe",
		Title:                "Private Documents",
		Integrity:            domain.IntegrityMedium,
		Bounds:               domain.Rect{X: 100, Y: 100, Width: 900, Height: 600},
	}
	respDrift, err := b.Observe(ctx, mcpCaller, ipc.BrokerObserveRequest{IncludeImage: true})
	if err != nil {
		t.Fatalf("Observe focus drifted: %v", err)
	}
	if !respDrift.Redacted || respDrift.RedactionReason != "window_lock_focus_drifted" {
		t.Fatalf("expected window_lock_focus_drifted, got %+v", respDrift)
	}
	if respDrift.ActiveWindowTitle != "[REDACTED]" || respDrift.ActiveWindowID != "" || respDrift.ActiveWindowApp != "" || respDrift.JPEGBase64 != "" {
		t.Fatalf("expected zero metadata leakage on focus_drifted, got %+v", respDrift)
	}
	if !respDrift.WindowLockEnabled || respDrift.LockedWindowID != "win-notepad" || respDrift.LockedAppLabel != "notepad.exe" {
		t.Fatalf("expected locked target info preserved on drift response, got %+v", respDrift)
	}
	if err := b.observeTokens.Peek(respDrift.ObservationID, mcpCaller.PrincipalID, mcpCaller.Role, "sess-v093", respDrift.Epoch); !errors.Is(err, ErrObserveTokenRedacted) {
		t.Fatalf("expected ErrObserveTokenRedacted for focus_drifted token, got %v", err)
	}
}

func TestV093MaskObserveJPEGRotatedCroppedTile(t *testing.T) {
	// Native unrotated panel 100x200 rotated 90 deg CW -> display 200x100.
	// CropRect covers [0, 100] x [0, 100] in panel space, i.e. right half of OS display: du in [0.5, 1.0].
	// Window occupies OS display [120, 160) x [20, 40) -> du in [0.6, 0.8], dv in [0.2, 0.4].
	// Inside cropped tile (width 200, height 200), mapped UV is u in [0.2, 0.6], v in [0.2, 0.4] -> [40,120) x [40,80).
	const encW, encH = 200, 200
	keepEnc := image.Rect(40, 40, 120, 80)
	bg := color.RGBA{R: 230, G: 80, B: 40, A: 255}
	fg := color.RGBA{R: 50, G: 210, B: 230, A: 255}
	raw := makeScopedSceneJPEG(t, encW, encH, keepEnc, bg, fg)

	layout := domain.CompositionLayout{
		TopologyRevision: 1,
		EncodedSize:      domain.Size{Width: encW, Height: encH},
		Tiles: []domain.DisplayTransform{
			{
				DisplayID:          "rot-90",
				Authorized:         true,
				TileRect:           domain.Rect{X: 0, Y: 0, Width: encW, Height: encH},
				UnrotatedPanelSize: domain.Size{Width: 100, Height: 200},
				CropRect:           domain.Rect{X: 0, Y: 0, Width: 100, Height: 100},
				PhysicalBounds:     domain.Rect{X: 0, Y: 0, Width: 200, Height: 100},
				LogicalBounds:      domain.Rect{X: 0, Y: 0, Width: 200, Height: 100},
				ScaleFactor:        1.0,
				RotationDegrees:    90,
			},
		},
	}

	out, ok := maskObserveJPEGToWindowScope(raw, layout, domain.Rect{X: 120, Y: 20, Width: 40, Height: 20}, true, 0)
	if !ok {
		t.Fatal("expected rotated cropped mask to succeed")
	}
	img, err := jpeg.Decode(bytes.NewReader(out))
	if err != nil {
		t.Fatalf("jpeg decode: %v", err)
	}
	assertMaskNavy(t, img, 10, 10, "outside rotated crop window")
	assertMaskNavy(t, img, 150, 60, "right of rotated crop window")
	ir, ig, ib, _ := img.At(80, 60).RGBA()
	if uint8(ib>>8) < 180 || uint8(ig>>8) < 170 || uint8(ir>>8) > 90 {
		t.Fatalf("expected preserved cyan interior at (80,60), got RGB(%d,%d,%d)", ir>>8, ig>>8, ib>>8)
	}

	// Corrupt JPEG must fail closed.
	if _, ok := maskObserveJPEGToWindowScope([]byte("not-a-jpeg"), layout, domain.Rect{X: 120, Y: 20, Width: 40, Height: 20}, true, 0); ok {
		t.Fatal("expected corrupt JPEG to fail closed")
	}
}

func TestV093FilterAndComposePropagatesWindowBoundsInPhysical(t *testing.T) {
	pol := privacy.Policy{
		DisableSelfPollutionForTest: true,
	}
	img := image.NewRGBA(image.Rect(0, 0, 200, 100))
	frames := []privacy.RawDisplayFrame{
		{
			Display: domain.DisplayInfo{
				ID:             "win-disp",
				PhysicalBounds: domain.Rect{X: 0, Y: 0, Width: 2560, Height: 1440},
				LogicalBounds:  domain.Rect{X: 0, Y: 0, Width: 1280, Height: 720},
				ScaleFactor:    2.0,
				IsPrimary:      true,
			},
			Image:                  img,
			IsActiveDisplay:        true,
			WindowBoundsInPhysical: true,
			Exclusion:              privacy.ExclusionVerified,
		},
	}
	req := ports.CaptureRequest{
		SessionID:     "sess-phys",
		Epoch:         1,
		ShareMode:     domain.ShareFollowActive,
		MaxLongEdgePx: 640,
	}
	win := domain.WindowIdentity{
		WindowID:             "w1",
		PID:                  10,
		ProcessStartUnixNano: 1,
		AppID:                "notepad.exe",
		Title:                "Test",
		Bounds:               domain.Rect{X: 100, Y: 100, Width: 800, Height: 600},
	}
	snap, _, err := pol.FilterAndCompose(req, 1, 1, win, nil, frames, time.Now())
	if err != nil {
		t.Fatalf("FilterAndCompose: %v", err)
	}
	if !snap.WindowBoundsInPhysical {
		t.Fatal("expected ObservationSnapshot.WindowBoundsInPhysical == true")
	}
}
