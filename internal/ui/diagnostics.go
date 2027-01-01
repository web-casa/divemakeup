package ui

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"slices"
	"strings"
	"time"

	mygoadapter "github.com/web-casa/divemakeup/internal/adapters/mygo"
	"github.com/web-casa/divemakeup/internal/config"
	"github.com/web-casa/divemakeup/internal/control"
	"github.com/web-casa/divemakeup/internal/decision"
	"github.com/web-casa/divemakeup/internal/domain"
	"github.com/web-casa/divemakeup/internal/dsl"
	"github.com/web-casa/divemakeup/internal/engine/tutor"
	"github.com/web-casa/divemakeup/internal/platform/observe"
	"github.com/web-casa/divemakeup/internal/telemetry"
)

// DoctorDisplayInfo reports sanitized display topology without capturing pixels.
type DoctorDisplayInfo struct {
	ID         string  `json:"id"`
	Primary    bool    `json:"primary"`
	Scale      float64 `json:"scale"`
	Rotation   int     `json:"rotation"`
	WidthPx    float64 `json:"width_px"`
	HeightPx   float64 `json:"height_px"`
	LogicalW   float64 `json:"logical_w"`
	LogicalH   float64 `json:"logical_h"`
	Authorized bool    `json:"authorized"`
}

// DoctorReport summarizes offline environment, permission, display, and config readiness.
// Strictly ZERO raw secrets, screenshots, or API keys are ever included (AGENTS.md §3.10).
type DoctorReport struct {
	TimestampUTC         string                     `json:"timestamp_utc"`
	GoVersion            string                     `json:"go_version"`
	GOOS                 string                     `json:"goos"`
	GOARCH               string                     `json:"goarch"`
	ConfigPath           string                     `json:"config_path"`
	ConfigValid          bool                       `json:"config_valid"`
	ConfigErr            string                     `json:"config_err,omitempty"`
	ActiveProvider       string                     `json:"active_provider"`
	ShareMode            string                     `json:"share_mode"`
	AuthorizedDisplayIDs []string                   `json:"authorized_display_ids,omitempty"`
	MissingDisplayIDs    []string                   `json:"missing_display_ids,omitempty"`
	ScreenRecording      string                     `json:"screen_recording_permission"`
	Microphone           string                     `json:"microphone_permission"`
	DisplayCount         int                        `json:"display_count"`
	Displays             []DoctorDisplayInfo        `json:"displays,omitempty"`
	DisplayErr           string                     `json:"display_err,omitempty"`
	KeyEnvPresent        map[string]bool            `json:"key_env_present"`
	SandboxCount         int                        `json:"sandbox_count"`
	FixCommands          []string                   `json:"fix_commands,omitempty"`
	ActionStageStats     telemetry.ActionStageStats `json:"action_stage_stats"`
	Healthy              bool                       `json:"healthy"`
}

func appendUniqueDoctorFixCommand(dst []string, cmd string) []string {
	cmd = strings.TrimSpace(cmd)
	if cmd == "" || slices.Contains(dst, cmd) {
		return dst
	}
	return append(dst, cmd)
}

func doctorLinuxLayerShellPresent() bool {
	exact := []string{
		"/usr/lib/libgtk4-layer-shell.so",
		"/usr/lib/libgtk4-layer-shell.so.0",
		"/usr/lib64/libgtk4-layer-shell.so",
		"/usr/lib64/libgtk4-layer-shell.so.0",
		"/usr/lib/x86_64-linux-gnu/libgtk4-layer-shell.so",
		"/usr/lib/x86_64-linux-gnu/libgtk4-layer-shell.so.0",
		"/usr/lib/aarch64-linux-gnu/libgtk4-layer-shell.so",
		"/usr/lib/aarch64-linux-gnu/libgtk4-layer-shell.so.0",
		"/usr/local/lib/libgtk4-layer-shell.so",
		"/usr/local/lib/libgtk4-layer-shell.so.0",
	}
	for _, p := range exact {
		if st, err := os.Stat(p); err == nil && !st.IsDir() {
			return true
		}
	}
	for _, pat := range []string{"/usr/lib/*/libgtk4-layer-shell.so*", "/usr/lib*/libgtk4-layer-shell.so*"} {
		if matches, err := filepath.Glob(pat); err == nil && len(matches) > 0 {
			return true
		}
	}
	return false
}

func doctorLinuxLayerShellFixCommand() string {
	if raw, err := os.ReadFile("/etc/os-release"); err == nil {
		lower := strings.ToLower(string(raw))
		switch {
		case strings.Contains(lower, "id=ubuntu") || strings.Contains(lower, "id=debian") || strings.Contains(lower, "id_like=debian") || strings.Contains(lower, "id_like=\"debian"):
			return "sudo apt install libgtk4-layer-shell0"
		case strings.Contains(lower, "id=arch") || strings.Contains(lower, "id=manjaro") || strings.Contains(lower, "id=cachyos") || strings.Contains(lower, "id=endeavouros") || strings.Contains(lower, "id_like=arch"):
			return "sudo pacman -S gtk4-layer-shell"
		case strings.Contains(lower, "id=fedora") || strings.Contains(lower, "id=rhel") || strings.Contains(lower, "id=centos") || strings.Contains(lower, "id=rocky") || strings.Contains(lower, "id=almalinux") || strings.Contains(lower, "id_like=\"rhel") || strings.Contains(lower, "id_like=fedora"):
			return "sudo dnf install gtk4-layer-shell"
		}
	}
	return "sudo apt install libgtk4-layer-shell0  # or: sudo pacman -S gtk4-layer-shell / sudo dnf install gtk4-layer-shell"
}

func doctorLinuxDevInputReadable() (present bool, readable bool) {
	events, err := filepath.Glob("/dev/input/event*")
	if err != nil || len(events) == 0 {
		return false, true
	}
	permDenied := false
	for _, ev := range events {
		f, oErr := os.Open(ev)
		if oErr == nil {
			_ = f.Close()
			return true, true
		}
		if errors.Is(oErr, os.ErrPermission) {
			permDenied = true
		}
	}
	return true, !permDenied
}

func doctorLinuxWaylandPortalPresent() bool {
	for _, p := range []string{
		"/usr/libexec/xdg-desktop-portal",
		"/usr/lib/xdg-desktop-portal",
		"/usr/lib/xdg-desktop-portal/xdg-desktop-portal",
		"/usr/share/dbus-1/services/org.freedesktop.portal.Desktop.service",
	} {
		if _, err := os.Stat(p); err == nil {
			return true
		}
	}
	return false
}

type doctorFixInput struct {
	goos            string
	configValid     bool
	screenRecording string
	microphone      string
	axTrusted       bool
	linuxSession    observe.LinuxSessionKind
	devInputPresent bool
	devInputOK      bool
	layerShellOK    bool
	waylandPortalOK bool
}

func collectDoctorFixCommands(in doctorFixInput) []string {
	var cmds []string
	switch in.goos {
	case "linux":
		if in.linuxSession == observe.LinuxSessionHeadless {
			cmds = appendUniqueDoctorFixCommand(cmds, "export WAYLAND_DISPLAY=wayland-0")
		}
		if in.devInputPresent && !in.devInputOK {
			cmds = appendUniqueDoctorFixCommand(cmds, "sudo usermod -aG input $USER && newgrp input")
		}
		if !in.layerShellOK {
			cmds = appendUniqueDoctorFixCommand(cmds, doctorLinuxLayerShellFixCommand())
		}
		if in.linuxSession != observe.LinuxSessionHeadless && in.linuxSession != observe.LinuxSessionX11 && !in.waylandPortalOK {
			cmds = appendUniqueDoctorFixCommand(cmds, "systemctl --user status xdg-desktop-portal")
		}
		if !in.configValid {
			cmds = appendUniqueDoctorFixCommand(cmds, "mv \"$HOME/.config/DiveMakeup/config.json\" \"$HOME/.config/DiveMakeup/config.json.bak\"")
		}
	case "darwin":
		if in.screenRecording == string(mygoadapter.PermissionDenied) || in.screenRecording == string(mygoadapter.PermissionNotDetermined) {
			cmds = appendUniqueDoctorFixCommand(cmds, "tccutil reset ScreenCapture com.webcasa.divemakeup && open \"x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture\"")
		}
		if !in.axTrusted {
			cmds = appendUniqueDoctorFixCommand(cmds, "open \"x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility\"")
		}
		if in.microphone == string(mygoadapter.PermissionDenied) {
			cmds = appendUniqueDoctorFixCommand(cmds, "open \"x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone\"")
		}
		if !in.configValid {
			cmds = appendUniqueDoctorFixCommand(cmds, "mv \"$HOME/Library/Application Support/DiveMakeup/config.json\" \"$HOME/Library/Application Support/DiveMakeup/config.json.bak\"")
		}
	case "windows":
		if in.microphone == string(mygoadapter.PermissionDenied) {
			cmds = appendUniqueDoctorFixCommand(cmds, "start ms-settings:privacy-microphone")
		}
		if !in.configValid {
			cmds = appendUniqueDoctorFixCommand(cmds, "move \"%APPDATA%\\DiveMakeup\\config.json\" \"%APPDATA%\\DiveMakeup\\config.json.bak\"")
		}
	}
	return cmds
}

// RunDoctor executes read-only offline diagnostics without starting GUI windows or contacting networks.
func RunDoctor(ctx context.Context, configPath string) DoctorReport {
	rep := DoctorReport{
		TimestampUTC: time.Now().UTC().Format(time.RFC3339),
		GoVersion:    runtime.Version(),
		GOOS:         runtime.GOOS,
		GOARCH:       runtime.GOARCH,
		ConfigPath:   telemetry.RedactUserHomePath(configPath),
		SandboxCount: len(tutor.AllSandboxes()),
		KeyEnvPresent: map[string]bool{
			"QWENAI_DIVE_KEY": os.Getenv("QWENAI_DIVE_KEY") != "",
			"google_api_key1": os.Getenv("google_api_key1") != "",
			"cf_api_key1":     os.Getenv("cf_api_key1") != "",
			"opencode_key":    os.Getenv("opencode_key") != "",
		},
	}

	cfg := config.DefaultConfig()
	if configPath != "" {
		raw, err := os.ReadFile(configPath)
		if err != nil {
			rep.ConfigErr = telemetry.RedactUserHomePath(err.Error())
		} else {
			loaded, _, pErr := config.ParseStoreJSON(raw)
			if pErr != nil {
				rep.ConfigErr = telemetry.RedactUserHomePath(pErr.Error())
			} else {
				cfg = loaded
			}
		}
	}
	if rep.ConfigErr == "" {
		if err := cfg.Validate(); err != nil {
			rep.ConfigErr = telemetry.RedactUserHomePath(err.Error())
		} else {
			rep.ConfigValid = true
		}
	}
	rep.ActiveProvider = string(cfg.Provider.Active)
	rep.ShareMode = cfg.Share.DefaultShareMode.String()

	if perms, err := mygoadapter.CheckAllM1Permissions(); err == nil {
		rep.ScreenRecording = string(perms.ScreenRecording)
		rep.Microphone = string(perms.Microphone)
	} else {
		rep.ScreenRecording = string(mygoadapter.PermissionUnknown)
		rep.Microphone = string(mygoadapter.PermissionUnknown)
	}

	obs := observe.New(observe.Options{PortalTokenStore: newPortalTokenStore()})
	defer obs.Close()
	if displays, err := obs.Displays(ctx); err != nil {
		rep.DisplayErr = telemetry.RedactUserHomePath(err.Error())
	} else {
		populateDoctorDisplayReport(&rep, cfg.Share, displays)
	}

	fixIn := doctorFixInput{
		goos:            runtime.GOOS,
		configValid:     rep.ConfigValid,
		screenRecording: rep.ScreenRecording,
		microphone:      rep.Microphone,
		axTrusted:       observe.IsAccessibilityTrusted(),
	}
	if runtime.GOOS == "linux" {
		fixIn.linuxSession = observe.DetectLinuxDesktopSession(nil)
		fixIn.devInputPresent, fixIn.devInputOK = doctorLinuxDevInputReadable()
		fixIn.layerShellOK = doctorLinuxLayerShellPresent()
		fixIn.waylandPortalOK = doctorLinuxWaylandPortalPresent()
	}
	rep.FixCommands = collectDoctorFixCommands(fixIn)
	rep.ActionStageStats = telemetry.DefaultActionStageRecorder().Snapshot()

	rep.Healthy = rep.ConfigValid &&
		rep.SandboxCount == 3 &&
		rep.ScreenRecording != string(mygoadapter.PermissionDenied)
	if runtime.GOOS == "darwin" || runtime.GOOS == "windows" {
		rep.Healthy = rep.Healthy && rep.DisplayErr == "" && rep.DisplayCount > 0
	}
	return rep
}

func populateDoctorDisplayReport(rep *DoctorReport, share config.ShareConfig, displays []domain.DisplayInfo) {
	rep.ShareMode = share.DefaultShareMode.String()
	rep.DisplayCount = len(displays)
	visibleIDs := make([]string, 0, len(displays))
	for _, d := range displays {
		visibleIDs = append(visibleIDs, d.ID)
	}
	validIDs, missingIDs, _ := config.ValidateAuthorizedDisplaysAgainstTopology(share, visibleIDs)
	rep.AuthorizedDisplayIDs = validIDs
	rep.MissingDisplayIDs = missingIDs
	rep.Displays = make([]DoctorDisplayInfo, 0, len(displays))
	for _, d := range displays {
		rep.Displays = append(rep.Displays, DoctorDisplayInfo{
			ID:         d.ID,
			Primary:    d.IsPrimary,
			Scale:      d.ScaleFactor,
			Rotation:   d.RotationDegrees,
			WidthPx:    d.PhysicalBounds.Width,
			HeightPx:   d.PhysicalBounds.Height,
			LogicalW:   d.LogicalBounds.Width,
			LogicalH:   d.LogicalBounds.Height,
			Authorized: slices.Contains(validIDs, d.ID),
		})
	}
}

// EvalCaseResult captures one deterministic offline evaluation benchmark case.
type EvalCaseResult struct {
	Name       string  `json:"name"`
	Passed     bool    `json:"passed"`
	DurationMS float64 `json:"duration_ms"`
	Detail     string  `json:"detail"`
}

// EvalReport summarizes the deterministic zero-network Dive Makeup evaluation suite.
type EvalReport struct {
	TimestampUTC string           `json:"timestamp_utc"`
	GOOS         string           `json:"goos"`
	GOARCH       string           `json:"goarch"`
	TotalCases   int              `json:"total_cases"`
	PassedCases  int              `json:"passed_cases"`
	AllPassed    bool             `json:"all_passed"`
	Cases        []EvalCaseResult `json:"cases"`
}

// RunOfflineEval executes deterministic offline benchmarks covering all 3 sandboxes,
// TutorOnly DSL write-rejection, and L0 fail-closed Decision Engine invariants.
func RunOfflineEval(ctx context.Context) EvalReport {
	rep := EvalReport{
		TimestampUTC: time.Now().UTC().Format(time.RFC3339),
		GOOS:         runtime.GOOS,
		GOARCH:       runtime.GOARCH,
	}

	add := func(name string, fn func() (bool, string)) {
		t0 := time.Now()
		ok, detail := fn()
		dur := float64(time.Since(t0).Microseconds()) / 1000.0
		rep.Cases = append(rep.Cases, EvalCaseResult{
			Name:       name,
			Passed:     ok,
			DurationMS: dur,
			Detail:     detail,
		})
		rep.TotalCases++
		if ok {
			rep.PassedCases++
		}
	}

	// 1-3. Deterministic sandbox verifiers.
	for _, spec := range tutor.AllSandboxes() {
		sb := spec
		add("sandbox_"+sb.ID, func() (bool, string) {
			var cmds []dsl.AnnotationCommand
			for i, tgt := range sb.Targets {
				if i%2 == 1 {
					cmds = append(cmds, dsl.AnnotationCommand{
						Op: dsl.AnnotRect,
						Points: []domain.Point{
							{X: tgt.LogicalRect.X, Y: tgt.LogicalRect.Y},
							{X: tgt.LogicalRect.X + tgt.LogicalRect.Width, Y: tgt.LogicalRect.Y + tgt.LogicalRect.Height},
						},
						Color: "blue",
						ID:    fmt.Sprintf("eval_%s_%d", sb.ID, i),
					})
				} else {
					cx := tgt.LogicalRect.X + tgt.LogicalRect.Width/2
					cy := tgt.LogicalRect.Y + tgt.LogicalRect.Height/2
					cmds = append(cmds, dsl.AnnotationCommand{
						Op:     dsl.AnnotCircle,
						Points: []domain.Point{{X: cx, Y: cy}},
						Radius: 24,
						Color:  "blue",
						ID:     fmt.Sprintf("eval_%s_%d", sb.ID, i),
					})
				}
			}
			grade := tutor.VerifySandboxAnnotations(sb.ID, cmds, domain.Point{})
			return grade.Passed, fmt.Sprintf("matched=%d/%d", len(grade.MatchedTargets), len(sb.Targets))
		})
	}

	// 4. TutorOnly DSL must strictly reject OS write commands while parsing read-only annotations.
	add("dsl_tutor_only_write_rejection", func() (bool, string) {
		p := dsl.NewStreamingCommandParser(dsl.ModeTutorOnly)
		cmds, err := p.Feed("circle 320,240,36 blue id target_1\nclick 320,240\n")
		if err == nil {
			return false, "expected error on write command in TutorOnly mode"
		}
		if len(cmds) != 1 {
			return false, fmt.Sprintf("expected 1 read-only annotation before rejection, got %d", len(cmds))
		}
		return true, "rejected click command and preserved read-only circle"
	})

	// 5. L0 Decision Engine fail-closed hazard short-circuit.
	add("decision_l0_fail_closed_hazard", func() (bool, string) {
		dec := decision.NewLocalDecider()
		sensObs := &domain.ObservationSnapshot{
			ObservationID: "eval-sens",
			CapturedAt:    time.Now(),
			ActiveWindow: domain.WindowIdentity{
				WindowID:     "win-1p",
				AppID:        "com.1password.1password",
				Title:        "1Password Vault",
				SensitiveApp: true,
				Integrity:    domain.IntegrityMedium,
			},
		}
		res := decision.EvaluateRiskFailClosed(ctx, dec, sensObs, domain.RiskL1LowImpact, decision.Question{
			Name:         "risk",
			Kind:         decision.KindPredicate,
			Instructions: "is sensitive?",
		}, 0.70, 0.60)
		if res.EffectiveRisk != domain.RiskL3HighRisk {
			return false, fmt.Sprintf("expected L3 risk escalation, got %v", res.EffectiveRisk)
		}
		return true, "escalated sensitive password manager observation to L3 fail-closed"
	})

	rep.AllPassed = rep.TotalCases > 0 && rep.PassedCases == rep.TotalCases
	return rep
}

// SanitizedSupportReport is a strictly typed, allowlisted diagnostic bundle safe for user-triggered
// file export and read-only UI inspection (v0.5.1 Batch 2.6, Gate 2d compliant — zero mygo.Clipboard,
// zero free text, zero raw error strings, zero custom hostnames or custom model names, zero secrets).
type SanitizedSupportReport struct {
	SchemaVersion         int                        `json:"schema_version"`
	AppVersion            string                     `json:"app_version"`
	GeneratedAtUTC        string                     `json:"generated_at_utc"`
	GOOS                  string                     `json:"goos"`
	GOARCH                string                     `json:"goarch"`
	Language              string                     `json:"language"`
	Theme                 string                     `json:"theme"`
	LiveBarDock           string                     `json:"live_bar_dock"`
	ActiveProvider        string                     `json:"active_provider"`
	DecisionStrategy      string                     `json:"decision_strategy"`
	DecisionBackend       string                     `json:"decision_backend"`
	GroundingMode         string                     `json:"grounding_mode"`
	LocalLLMEnabled       bool                       `json:"local_llm_enabled"`
	HideFromScreenShare   bool                       `json:"hide_from_screen_share"`
	ScreenPermission      string                     `json:"screen_permission"`
	MicPermission         string                     `json:"mic_permission"`
	DisplayCount          int                        `json:"display_count"`
	ConfiguredKeySlots    map[string]bool            `json:"configured_key_slots"`
	LastSafetyPauseReason string                     `json:"last_safety_pause_reason,omitempty"`
	RecentErrorCodes      []string                   `json:"recent_error_codes,omitempty"`
	ActionStageStats      telemetry.ActionStageStats `json:"action_stage_stats"`
}

var allowedSafetyPauseReasons = []string{
	"secure_input_active",
	"os_marked_sensitive_app",
	"password_manager_matched",
	"system_auth_or_lock_matched",
	"terminal_protected",
	"browser_auth_or_payment_matched",
	"custom_keyword_matched",
}

// SetLastSafetyPauseReason attaches an allowlisted non-PII sensitive-window pause category
// (ignoring any unrecognized or free-text values fail-closed).
func (r *SanitizedSupportReport) SetLastSafetyPauseReason(raw string) {
	if r == nil {
		return
	}
	r.LastSafetyPauseReason = sanitizeSupportEnum(raw, allowedSafetyPauseReasons, "")
}

var allowedSupportErrorCodes = map[string]struct{}{
	"auth_failed":             {},
	"rate_limited":            {},
	"timeout":                 {},
	"network_error":           {},
	"audio_idle_timeout":      {},
	"server_inference_error":  {},
	"permission_denied":       {},
	"budget_exhausted":        {},
	"self_pollution_detected": {},
	"sensitive_window_paused": {},
	"ws_closed":               {},
	"stt_failed":              {},
	"tts_failed":              {},
	"invalid_config":          {},
}

func sanitizeSupportEnum(raw string, allowed []string, fallback string) string {
	v := strings.ToLower(strings.TrimSpace(raw))
	for _, a := range allowed {
		if v == a {
			return v
		}
	}
	return fallback
}

// BuildSanitizedSupportReport constructs a strictly typed, zero-free-text diagnostic report.
func BuildSanitizedSupportReport(
	cfg config.Config,
	perms control.PermissionSnapshot,
	displayCount int,
	hasSecret func(config.SecretKey) bool,
	recentCodes []string,
) SanitizedSupportReport {
	if displayCount < 0 {
		displayCount = 0
	}
	slots := map[string]bool{}
	for _, sk := range []config.SecretKey{
		config.SecretKeyQwenAPIKey,
		config.SecretKeyGeminiAPIKey,
		config.SecretKeyOpenAIAPIKey,
		config.SecretKeyDoubaoAPIKey,
		config.SecretKeyVolcArkAPIKey,
		config.SecretKeyDeepSeekAPIKey,
		config.SecretKeyAnthropicAPIKey,
		config.SecretKeyOpenRouterAPIKey,
		config.SecretKeyOpenCodeGoAPIKey,
		config.SecretKeyMOSSAPIKey,
		config.SecretKeyTrustedRouterAPIKey,
		config.SecretKeyQuickSilverProAPIKey,
		config.SecretKeyGroqAPIKey,
		config.SecretKeySiliconFlowAPIKey,
		config.SecretKeyCustomAPIKey,
	} {
		if hasSecret != nil {
			slots[string(sk)] = hasSecret(sk)
		} else {
			slots[string(sk)] = false
		}
	}
	filteredCodes := make([]string, 0, len(recentCodes))
	for _, code := range recentCodes {
		c := strings.ToLower(strings.TrimSpace(code))
		if _, ok := allowedSupportErrorCodes[c]; ok {
			filteredCodes = append(filteredCodes, c)
			if len(filteredCodes) >= 16 {
				break
			}
		}
	}
	return SanitizedSupportReport{
		SchemaVersion:       1,
		AppVersion:          AppVersion,
		GeneratedAtUTC:      time.Now().UTC().Format(time.RFC3339),
		GOOS:                runtime.GOOS,
		GOARCH:              runtime.GOARCH,
		Language:            sanitizeSupportEnum(cfg.UI.Language, []string{"system", "zh", "en", "zh-tw", "ja", "de", "ko", "es", "fr"}, "system"),
		Theme:               sanitizeSupportEnum(cfg.UI.Theme, []string{"light", "dark", "system"}, "light"),
		LiveBarDock:         string(cfg.UI.EffectiveLiveBarDock()),
		ActiveProvider:      sanitizeSupportEnum(string(cfg.Provider.Active), []string{"mock", "qwen", "gemini", "openai", "doubao", "custom"}, "mock"),
		DecisionStrategy:    string(cfg.Decision.EffectiveStrategy()),
		DecisionBackend:     string(cfg.Decision.EffectiveBackend()),
		GroundingMode:       string(cfg.Grounding.EffectiveMode()),
		LocalLLMEnabled:     cfg.LocalLLM.Enabled,
		HideFromScreenShare: cfg.Privacy.HideWindowsFromScreenShare,
		ScreenPermission:    sanitizeSupportEnum(perms.ScreenRecording, []string{"granted", "denied", "not_determined", "not_required", "unknown"}, "unknown"),
		MicPermission:       sanitizeSupportEnum(perms.Microphone, []string{"granted", "denied", "not_determined", "not_required", "unknown"}, "unknown"),
		DisplayCount:        displayCount,
		ConfiguredKeySlots:  slots,
		RecentErrorCodes:    filteredCodes,
		ActionStageStats:    telemetry.DefaultActionStageRecorder().Snapshot(),
	}
}

// StageLatencyDiagnosticRow is a localized, zero-PII latency display row for diagnostics UI.
type StageLatencyDiagnosticRow struct {
	StageKey string
	Label    string
	Count    int64
	LastMs   float64
	P50Ms    float64
	P95Ms    float64
	MaxMs    float64
	Value    string
}

func stageLatencyLabelsForLang(lang Language) telemetry.StageLatencyLabels {
	switch lang {
	case LangZH:
		return telemetry.StageLatencyLabels{
			Observe:      "画面采集",
			ModelRTT:     "模型往返",
			Grounding:    "元素定位",
			ApprovalWait: "审批等待",
			ActExec:      "操作执行",
			PostVerify:   "执行核验",
		}
	case LangZHTW:
		return telemetry.StageLatencyLabels{
			Observe:      "畫面擷取",
			ModelRTT:     "模型往返",
			Grounding:    "元素定位",
			ApprovalWait: "審批等待",
			ActExec:      "操作執行",
			PostVerify:   "執行核驗",
		}
	case LangJA:
		return telemetry.StageLatencyLabels{
			Observe:      "画面取得",
			ModelRTT:     "モデル往復",
			Grounding:    "要素位置特定",
			ApprovalWait: "承認待ち",
			ActExec:      "操作実行",
			PostVerify:   "実行確認",
		}
	case LangDE:
		return telemetry.StageLatencyLabels{
			Observe:      "Bildaufnahme",
			ModelRTT:     "Modell-Latenz",
			Grounding:    "Element-Ortung",
			ApprovalWait: "Freigabe-Wartezeit",
			ActExec:      "Aktionsausführung",
			PostVerify:   "Nachprüfung",
		}
	case LangKO:
		return telemetry.StageLatencyLabels{
			Observe:      "화면 캡처",
			ModelRTT:     "모델 왕복",
			Grounding:    "요소 위치 확인",
			ApprovalWait: "승인 대기",
			ActExec:      "동작 실행",
			PostVerify:   "실행 검증",
		}
	case LangES:
		return telemetry.StageLatencyLabels{
			Observe:      "Captura de pantalla",
			ModelRTT:     "Latencia del modelo",
			Grounding:    "Localización de elementos",
			ApprovalWait: "Espera de aprobación",
			ActExec:      "Ejecución de acción",
			PostVerify:   "Verificación posterior",
		}
	case LangFR:
		return telemetry.StageLatencyLabels{
			Observe:      "Capture d'écran",
			ModelRTT:     "Latence du modèle",
			Grounding:    "Repérage des éléments",
			ApprovalWait: "Attente d'approbation",
			ActExec:      "Exécution de l'action",
			PostVerify:   "Vérification post-action",
		}
	default:
		return telemetry.DefaultStageLatencyLabels()
	}
}

func stageLabelForLang(labels telemetry.StageLatencyLabels, stage string) string {
	switch stage {
	case telemetry.StageObserve:
		return labels.Observe
	case telemetry.StageModelRTT:
		return labels.ModelRTT
	case telemetry.StageGrounding:
		return labels.Grounding
	case telemetry.StageApprovalWait:
		return labels.ApprovalWait
	case telemetry.StageActExec:
		return labels.ActExec
	case telemetry.StagePostVerify:
		return labels.PostVerify
	default:
		return stage
	}
}

// BuildStageLatencyDiagnosticRows returns localized, zero-PII diagnostic rows for sampled stages.
func BuildStageLatencyDiagnosticRows(stats telemetry.ActionStageStats, lang Language) []StageLatencyDiagnosticRow {
	labels := stageLatencyLabelsForLang(lang)
	rows := make([]StageLatencyDiagnosticRow, 0, len(telemetry.ActionStages))
	for _, stage := range telemetry.ActionStages {
		m, ok := stats.Stage(stage)
		if !ok || m.Count <= 0 {
			continue
		}
		rows = append(rows, StageLatencyDiagnosticRow{
			StageKey: stage,
			Label:    stageLabelForLang(labels, stage),
			Count:    m.Count,
			LastMs:   m.LastMs,
			P50Ms:    m.P50Ms,
			P95Ms:    m.P95Ms,
			MaxMs:    m.MaxMs,
			Value:    fmt.Sprintf("p50 %.1fms · p95 %.1fms · max %.1fms (n=%d)", m.P50Ms, m.P95Ms, m.MaxMs, m.Count),
		})
	}
	return rows
}

// FormatStageLatencySummary returns a localized compact zero-PII latency summary line.
func FormatStageLatencySummary(stats telemetry.ActionStageStats, lang Language) string {
	return telemetry.FormatStageStatsCompact(stats, stageLatencyLabelsForLang(lang))
}

// FormatSupportReportJSON serializes rep into indented UTF-8 JSON.
func FormatSupportReportJSON(rep SanitizedSupportReport) ([]byte, error) {
	return json.MarshalIndent(rep, "", "  ")
}

// ExportSanitizedSupportReport atomically writes a sanitized JSON report to targetPath with 0600
// permissions (best-effort POSIX permissions; Windows inherits user-profile ACLs), rejecting
// symlink targets fail-closed (Codex P1-12).
func ExportSanitizedSupportReport(targetPath string, rep SanitizedSupportReport) error {
	cleanPath := filepath.Clean(strings.TrimSpace(targetPath))
	if cleanPath == "" || cleanPath == "." {
		return errors.New("diagnostics: empty export path")
	}
	if info, err := os.Lstat(cleanPath); err == nil {
		if info.Mode()&os.ModeSymlink != 0 {
			return errors.New("diagnostics: refusing to overwrite symlink target")
		}
		if info.IsDir() {
			return errors.New("diagnostics: export target is a directory")
		}
	} else if !errors.Is(err, os.ErrNotExist) {
		return err
	}
	dir := filepath.Dir(cleanPath)
	if err := os.MkdirAll(dir, 0o700); err != nil {
		return err
	}
	raw, err := FormatSupportReportJSON(rep)
	if err != nil {
		return err
	}
	raw = append(raw, '\n')
	tmp, err := os.CreateTemp(dir, ".dive-support-*.tmp")
	if err != nil {
		return err
	}
	tmpPath := tmp.Name()
	cleanup := true
	defer func() {
		if cleanup {
			_ = os.Remove(tmpPath)
		}
	}()
	if err := tmp.Chmod(0o600); err != nil {
		_ = tmp.Close()
		return err
	}
	if _, err := tmp.Write(raw); err != nil {
		_ = tmp.Close()
		return err
	}
	if err := tmp.Sync(); err != nil {
		_ = tmp.Close()
		return err
	}
	if err := tmp.Close(); err != nil {
		return err
	}
	if err := os.Rename(tmpPath, cleanPath); err != nil {
		return err
	}
	cleanup = false
	return nil
}
