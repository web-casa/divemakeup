package ui

import (
	"bytes"
	"context"
	"log/slog"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/web-casa/divemakeup/internal/config"
	"github.com/web-casa/divemakeup/internal/control"
	"github.com/web-casa/divemakeup/internal/domain"
	"github.com/web-casa/divemakeup/internal/dsl"
	"github.com/web-casa/divemakeup/internal/engine/realtime"
	"github.com/web-casa/divemakeup/internal/engine/tutor"
	"github.com/web-casa/divemakeup/internal/platform/observe"
	"github.com/web-casa/divemakeup/internal/ports"
	"github.com/web-casa/divemakeup/internal/privacy"
)

type v093RecordingProvider struct {
	mu      sync.Mutex
	events  chan realtime.Event
	inputs  []realtime.TurnInput
	inputCh chan realtime.TurnInput
}

func newV093RecordingProvider() *v093RecordingProvider {
	return &v093RecordingProvider{
		events:  make(chan realtime.Event, 16),
		inputCh: make(chan realtime.TurnInput, 8),
	}
}

func (p *v093RecordingProvider) Name() string { return string(config.ProviderMock) }
func (p *v093RecordingProvider) Capabilities() realtime.ProviderCapabilities {
	return realtime.ProviderCapabilities{
		SupportsOnDemandTurnImage: true,
		SupportsAudioInput:        true,
	}
}
func (p *v093RecordingProvider) Connect(context.Context, config.SessionPolicy) error { return nil }
func (p *v093RecordingProvider) Events() <-chan realtime.Event                       { return p.events }
func (p *v093RecordingProvider) SubmitTurn(_ context.Context, in realtime.TurnInput) error {
	p.mu.Lock()
	p.inputs = append(p.inputs, in)
	p.mu.Unlock()
	p.inputCh <- in
	return nil
}
func (p *v093RecordingProvider) CancelTurn(context.Context, uint64, uint64) error { return nil }
func (p *v093RecordingProvider) Close() error                                     { return nil }

func (p *v093RecordingProvider) waitTurn(t *testing.T) realtime.TurnInput {
	t.Helper()
	select {
	case in := <-p.inputCh:
		return in
	case <-time.After(2 * time.Second):
		t.Fatal("timed out waiting for provider SubmitTurn")
		return realtime.TurnInput{}
	}
}

func (p *v093RecordingProvider) sendAnnotationAndWait(
	t *testing.T,
	sessID string,
	epoch uint64,
	turnID string,
	obs *domain.ObservationSnapshot,
	circleID string,
) realtime.AnnotationApplyResult {
	t.Helper()
	resCh := make(chan realtime.AnnotationApplyResult, 1)
	p.events <- realtime.Event{
		Kind:      realtime.EventAnnotationBatch,
		SessionID: sessID,
		Epoch:     epoch,
		TurnID:    turnID,
		AnnotationEnv: dsl.AnnotationEnvelope{
			SessionID:       sessID,
			Epoch:           epoch,
			TurnID:          turnID,
			ObservationID:   obs.ObservationID,
			DisplayRevision: obs.DisplayRevision,
			TargetRevision:  obs.TargetRevision,
			TileID:          "disp-1",
			Space:           dsl.SpaceTileNorm,
		},
		Annotations: []dsl.AnnotationCommand{
			{
				Op:     dsl.AnnotCircle,
				ID:     circleID,
				Points: []domain.Point{{X: 500, Y: 500}},
				Radius: 30,
				Color:  "#3B82F6",
			},
		},
		ApplyResultCh: resCh,
	}
	select {
	case res := <-resCh:
		return res
	case <-time.After(2 * time.Second):
		t.Fatal("timed out waiting for annotation apply result")
		return realtime.AnnotationApplyResult{}
	}
}

func newV093PhysicalHarness(t *testing.T, obs *v077ResilienceObserver, mic *fakeMic) (*SessionCore, *OverlayManager, *tutor.TutorEngine, *v093RecordingProvider, config.SessionPolicy) {
	t.Helper()
	mgr := NewOverlayManager(1, false)
	t.Cleanup(mgr.Close)
	if _, err := mgr.BindDisplay("disp-1", domain.Size{Width: 1280, Height: 720}, domain.Point{}, 1); err != nil {
		t.Fatalf("BindDisplay: %v", err)
	}
	excl := privacy.NewExclusionHealthMachine(time.Now)
	core := NewSessionCore(SessionCoreOptions{
		Observer:        obs,
		OverlayManager:  mgr,
		ExclusionHealth: excl,
		Mic:             mic,
		Permissions: fakePermInspector{
			snap: control.PermissionSnapshot{
				ScreenRecording: "granted",
				Microphone:      "granted",
			},
		},
	})
	t.Cleanup(core.Close)

	cfg := config.DefaultConfig()
	cfg.Share.AuthorizedDisplayIDs = []string{"disp-1"}
	cfg.Audio.MicEnabled = mic != nil
	pol, err := config.BuildSessionPolicy(config.SessionPolicyInput{
		Config:          cfg,
		SessionID:       "sess-v093-35",
		Epoch:           1,
		PinnedDisplayID: "disp-1",
		MicAllowed:      mic != nil,
		CreatedAt:       time.Now(),
	})
	if err != nil {
		t.Fatalf("BuildSessionPolicy: %v", err)
	}
	prov := newV093RecordingProvider()
	eng, err := tutor.NewTutorEngine(tutor.Options{
		Policy:          pol,
		Provider:        prov,
		Epochs:          core.epochs,
		State:           core.state,
		Overlay:         mgr,
		Revisions:       mgr,
		ExclusionHealth: excl,
	})
	if err != nil {
		t.Fatalf("NewTutorEngine: %v", err)
	}
	if err := eng.Start(context.Background()); err != nil {
		t.Fatalf("eng.Start: %v", err)
	}
	t.Cleanup(func() { _ = eng.Close() })

	core.opMu.Lock()
	core.activeEngine = eng
	core.activePolicy = &pol
	core.activeSandboxID = ""
	core.opMu.Unlock()

	if err := core.verifyExclusionHealth(context.Background(), pol, true); err != nil {
		t.Fatalf("verifyExclusionHealth: %v", err)
	}
	return core, mgr, eng, prov, pol
}

func TestV093Issue35_NotifyNewTurnStartedBeforeCapture(t *testing.T) {
	modes := []struct {
		name string
		ptt  bool
	}{
		{name: "SubmitTextTurn", ptt: false},
		{name: "VoicePTT", ptt: true},
	}

	for _, tc := range modes {
		t.Run(tc.name, func(t *testing.T) {
			var (
				mgrRef       *OverlayManager
				obsCallMu    sync.Mutex
				overlayAtCap map[int]int
			)
			overlayAtCap = make(map[int]int)
			obs := &v077ResilienceObserver{dispRev: 1}
			obs.fn = func(call int, req ports.CaptureRequest) (observe.CaptureOutcome, error) {
				if mgrRef != nil {
					_, items, _ := mgrRef.SnapshotDisplay("disp-1")
					obsCallMu.Lock()
					overlayAtCap[call] = len(items)
					obsCallMu.Unlock()
				}
				out := v077ValidOutcome(req, 1, privacy.ExclusionConfigured, false)
				out.Snapshot.ObservationID = "obs-" + tc.name + "-" + string(rune('0'+call))
				return out, nil
			}

			var mic *fakeMic
			if tc.ptt {
				mic = &fakeMic{}
			}
			core, mgr, eng, prov, pol := newV093PhysicalHarness(t, obs, mic)
			mgrRef = mgr

			submitTurn := func(prompt string) string {
				if !tc.ptt {
					tid, err := core.SubmitTextTurn(context.Background(), prompt, domain.Point{})
					if err != nil {
						t.Fatalf("SubmitTextTurn(%q): %v", prompt, err)
					}
					return tid
				}
				tok, err := core.BeginPTT(PTTSourceLiveBar)
				if err != nil {
					t.Fatalf("BeginPTT: %v", err)
				}
				tid, ok, err := core.CommitPTT(context.Background(), PTTSourceLiveBar, tok)
				if err != nil || !ok {
					t.Fatalf("CommitPTT: ok=%v err=%v", ok, err)
				}
				return tid
			}

			// Turn 1: capture obs1 and render circle c1.
			t1 := submitTurn("first turn")
			in1 := prov.waitTurn(t)
			if in1.Observation == nil {
				t.Fatal("expected turn 1 observation")
			}
			obs1 := *in1.Observation

			res1 := prov.sendAnnotationAndWait(t, pol.SessionID(), 1, t1, &obs1, "c1")
			if !res1.Applied {
				t.Fatalf("expected turn 1 annotation applied, got %+v", res1)
			}
			_, items, ok := mgr.SnapshotDisplay("disp-1")
			if !ok || len(items) != 1 || items[0].ID != "c1" {
				t.Fatalf("expected 1 live circle c1 on disp-1, got ok=%v items=%+v", ok, items)
			}

			// Complete Turn 1 cleanly so Turn 2 can start.
			prov.events <- realtime.Event{
				Kind:      realtime.EventTurnComplete,
				SessionID: pol.SessionID(),
				Epoch:     1,
				TurnID:    t1,
			}

			// Turn 2: NotifyNewTurnStarted MUST have cleared c1 BEFORE physical capture ran.
			capCountBeforeT2 := obs.CallCount()
			t2 := submitTurn("second turn")
			in2 := prov.waitTurn(t)
			if in2.Observation == nil {
				t.Fatal("expected turn 2 observation")
			}
			obs2 := *in2.Observation

			turn2Call := capCountBeforeT2 + 1
			obsCallMu.Lock()
			itemsDuringT2Cap := overlayAtCap[turn2Call]
			obsCallMu.Unlock()
			if itemsDuringT2Cap != 0 {
				t.Fatalf("expected Turn 1 overlay cleared BEFORE Turn 2 physical capture, got %d items during capture", itemsDuringT2Cap)
			}
			if obs2.TargetRevision <= obs1.TargetRevision {
				t.Fatalf("expected obs2.TargetRevision (%d) > obs1.TargetRevision (%d)", obs2.TargetRevision, obs1.TargetRevision)
			}

			// Late stale annotation referencing obs1 under Turn 1 is dropped as stale turn,
			// and referencing obs1 under Turn 2 is rejected as observation_mismatch; overlay stays empty.
			staleBefore := eng.Metrics().StaleEventsDropped
			prov.events <- realtime.Event{
				Kind:      realtime.EventAnnotationBatch,
				SessionID: pol.SessionID(),
				Epoch:     1,
				TurnID:    t1,
				AnnotationEnv: dsl.AnnotationEnvelope{
					SessionID:       pol.SessionID(),
					Epoch:           1,
					TurnID:          t1,
					ObservationID:   obs1.ObservationID,
					DisplayRevision: obs1.DisplayRevision,
					TargetRevision:  obs1.TargetRevision,
					TileID:          "disp-1",
					Space:           dsl.SpaceTileNorm,
				},
				Annotations: []dsl.AnnotationCommand{
					{Op: dsl.AnnotCircle, ID: "stale-t1-c1", Points: []domain.Point{{X: 500, Y: 500}}, Radius: 30, Color: "#3B82F6"},
				},
			}
			staleRes := prov.sendAnnotationAndWait(t, pol.SessionID(), 1, t2, &obs1, "stale-c1")
			if staleRes.Applied || staleRes.ReasonCode == "" {
				t.Fatalf("expected stale obs1 annotation under Turn 2 rejected, got %+v", staleRes)
			}
			if eng.Metrics().StaleEventsDropped <= staleBefore {
				t.Fatalf("expected StaleEventsDropped to increment for late Turn 1 obs1 annotation (before=%d after=%d)", staleBefore, eng.Metrics().StaleEventsDropped)
			}
			if _, items, _ := mgr.SnapshotDisplay("disp-1"); len(items) != 0 {
				t.Fatalf("expected overlay to remain empty after stale rejection, got %+v", items)
			}

			// Valid Turn 2 annotation referencing obs2 must succeed and render c2.
			res2 := prov.sendAnnotationAndWait(t, pol.SessionID(), 1, t2, &obs2, "c2")
			if !res2.Applied {
				t.Fatalf("expected turn 2 annotation applied, got %+v", res2)
			}
			_, items, ok = mgr.SnapshotDisplay("disp-1")
			if !ok || len(items) != 1 || items[0].ID != "c2" {
				t.Fatalf("expected 1 live circle c2 on disp-1, got ok=%v items=%+v", ok, items)
			}
		})
	}
}

func TestV093Issue35_EmitDegradedStructuredLog(t *testing.T) {
	var logBuf bytes.Buffer
	prevLogger := slog.Default()
	slog.SetDefault(slog.New(slog.NewTextHandler(&logBuf, &slog.HandlerOptions{Level: slog.LevelWarn})))
	t.Cleanup(func() { slog.SetDefault(prevLogger) })

	obs := &v077ResilienceObserver{dispRev: 1}
	obs.fn = func(call int, req ports.CaptureRequest) (observe.CaptureOutcome, error) {
		out := v077ValidOutcome(req, 1, privacy.ExclusionConfigured, false)
		out.Snapshot.ObservationID = "obs-log-check"
		return out, nil
	}
	core, mgr, _, prov, pol := newV093PhysicalHarness(t, obs, nil)

	t1, err := core.SubmitTextTurn(context.Background(), "TOP_SECRET_USER_PROMPT", domain.Point{})
	if err != nil {
		t.Fatalf("SubmitTextTurn: %v", err)
	}
	in1 := prov.waitTurn(t)
	obs1 := *in1.Observation

	// Bump target revision so obs1 becomes stale.
	mgr.NotifyNewTurnStarted()

	res := prov.sendAnnotationAndWait(t, pol.SessionID(), 1, t1, &obs1, "stale-log-c")
	if res.Applied || res.ReasonCode != "stale_geometry" {
		t.Fatalf("expected stale_geometry rejection, got %+v", res)
	}

	logged := logBuf.String()
	for _, want := range []string{
		"code=stale_geometry",
		"epoch=1",
		"turn=" + t1,
		"obs_id=obs-log-check",
		"cur_disp_rev=",
		"cur_target_rev=",
	} {
		if !strings.Contains(logged, want) {
			t.Fatalf("expected structured warn log to contain %q, got:\n%s", want, logged)
		}
	}
	if strings.Contains(logged, "TOP_SECRET_USER_PROMPT") {
		t.Fatalf("degraded log leaked user prompt:\n%s", logged)
	}
}

func TestV093Issue37_FallbackAwarePrimaryAPIKey(t *testing.T) {
	openCodeCfg, _, err := config.BuildPlatformConfigPatch(config.DefaultConfig(), config.PlatformOpenCodeGo, "", "", "")
	if err != nil {
		t.Fatalf("BuildPlatformConfigPatch(PlatformOpenCodeGo): %v", err)
	}
	cfgPath := filepath.Join(t.TempDir(), "config.json")
	store, err := config.NewStore(cfgPath)
	if err != nil {
		t.Fatalf("config.NewStore: %v", err)
	}
	if err := store.Save(openCodeCfg); err != nil {
		t.Fatalf("store.Save: %v", err)
	}

	memSecrets := config.NewMemorySecretStore()
	if err := memSecrets.Set(config.SecretKeyOpenCodeGoAPIKey, []byte("test-opencode-go-key-value")); err != nil {
		t.Fatalf("memSecrets.Set: %v", err)
	}
	// Ensure SecretKeyCustomAPIKey is strictly absent.
	if has, _ := memSecrets.Has(config.SecretKeyCustomAPIKey); has {
		t.Fatal("expected SecretKeyCustomAPIKey to be empty")
	}

	app := NewDesktopAppWithOptions(DesktopAppOptions{
		Lang:            LangZH,
		ConfigPath:      cfgPath,
		secretsOverride: memSecrets,
	})
	defer app.Close()

	if !app.Onboarding.ProviderReady.Get() {
		t.Fatal("expected Onboarding.ProviderReady == true via vendor fallback key")
	}
	if app.QuickInput == nil || app.QuickInput.QuickSettings == nil {
		t.Fatal("expected QuickInput.QuickSettings initialized")
	}
	if !app.QuickInput.QuickSettings.AIConfigured.Peek() {
		t.Fatal("expected QuickSettings.AIConfigured.Peek() == true via vendor fallback key")
	}
	if strings.TrimSpace(app.QuickInput.QuickSettings.AISummary.Peek()) == "" {
		t.Fatal("expected non-empty QuickSettings.AISummary via vendor fallback key")
	}

	tray := app.currentTrayState(LangZH)
	if !tray.AIConfigured || strings.TrimSpace(tray.AISummary) == "" {
		t.Fatalf("expected currentTrayState AIConfigured=true with non-empty summary, got %+v", tray)
	}

	// Strict origin isolation: switching CustomBaseURL to an unverified host must drop readiness to false.
	untrustedCfg := openCodeCfg.Clone()
	untrustedCfg.Provider.CustomBaseURL = "https://untrusted.example.com/v1"
	hasUntrusted, err := app.Core.HasPrimaryAPIKey(untrustedCfg.Provider)
	if err != nil {
		t.Fatalf("HasPrimaryAPIKey(untrusted): %v", err)
	}
	if hasUntrusted {
		t.Fatal("expected HasPrimaryAPIKey == false for unverified origin https://untrusted.example.com/v1")
	}
	if err := app.Core.ApplyEphemeralConfig(untrustedCfg); err != nil {
		t.Fatalf("ApplyEphemeralConfig(untrusted): %v", err)
	}
	if trayUntrusted := app.currentTrayState(LangZH); trayUntrusted.AIConfigured {
		t.Fatalf("expected currentTrayState AIConfigured=false for untrusted origin, got %+v", trayUntrusted)
	}
}
