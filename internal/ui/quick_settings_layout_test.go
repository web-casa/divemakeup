package ui

import (
	"runtime"
	"testing"

	mygoui "github.com/egoist/mygo/ui"
	"github.com/web-casa/divemakeup/internal/config"
)

// The drawer's window height is declared per page, so in every language, and whichever safety
// mode's description shows, the whole root page must sit inside the window it asks for.
func TestQuickSettingsRootFitsItsWindowInEveryLanguage(t *testing.T) {
	mygoui.TakeTurn(t)
	for _, lang := range AllConcreteLanguages() {
		for _, mode := range []struct {
			exec bool
			tier string
		}{{true, "full_auto"}, {true, "relaxed_safe"}, {true, "standard"}, {false, "standard"}} {
			qi := NewQuickInputState(lang)
			qi.Mode.Set(IslandModeSettings)
			qi.QuickSettings.ExecMode.Set(mode.exec)
			qi.QuickSettings.ApprovalTier.Set(mode.tier)
			w, h := qi.DesiredSize()
			tt := mygoui.NewTester(func() { RenderQuickInput(qi) }, float32(w), float32(h))
			tt.Frame()
			_, _, both := showInLabelsForOS(lang, runtime.GOOS)
			// The "More" line is the last one; its card ends a little below its text.
			for want, margin := range map[string]float32{v070For(lang).QSMore: 18, both: 8} {
				r, ok := tt.Find(want)
				if !ok {
					t.Errorf("%s/%s: %q not found", lang, mode.tier, want)
					continue
				}
				if r.X < 0 || r.X+r.W > float32(w)-8 || r.Y+r.H > float32(h)-margin {
					t.Errorf("%s/%s exec=%v: %q at %+v does not fit the %dx%d window", lang, mode.tier, mode.exec, want, r, w, h)
				}
			}
			tt.Close()
		}
	}
}

// Every response style shows its one-line description, and the setup button below the model
// cards stays inside the window.
func TestQuickSettingsYourAIFitsItsWindowInEveryLanguage(t *testing.T) {
	mygoui.TakeTurn(t)
	for _, lang := range AllConcreteLanguages() {
		v := v070For(lang)
		for preset, hint := range map[string]string{"fast": v.QSStyleFastHint, "balanced": v.QSStyleBalancedHint, "smart": v.QSStyleThoroughHint} {
			qi := NewQuickInputState(lang)
			qi.Mode.Set(IslandModeSettings)
			qi.QuickSettings.goPage(QSYourAI)
			qi.QuickSettings.RoutingPreset = mygoui.NewSignal(preset)
			w, h := qi.DesiredSize()
			tt := mygoui.NewTester(func() { RenderQuickInput(qi) }, float32(w), float32(h))
			tt.Frame()
			for _, want := range []string{hint, v.QSAIConfigureKeyBtn} {
				r, ok := tt.Find(want)
				if !ok {
					t.Errorf("%s/%s: %q not found", lang, preset, want)
					continue
				}
				if r.X < 0 || r.X+r.W > float32(w)-8 || r.Y+r.H > float32(h)-8 {
					t.Errorf("%s/%s: %q at %+v does not fit the %dx%d window", lang, preset, want, r, w, h)
				}
			}
			tt.Close()
		}
	}
}

func TestStyleSessionNoticeLeavesOtherNoticesAlone(t *testing.T) {
	qs := NewQuickSettingsState(LangEN)
	note := v070For(LangEN).QSStyleNextSession
	setStyleSessionNotice(qs, true)
	if got := qs.ActiveSwitchNotice.Peek(); got != note {
		t.Fatalf("pending style: notice = %q", got)
	}
	setStyleSessionNotice(qs, false)
	if got := qs.ActiveSwitchNotice.Peek(); got != "" {
		t.Fatalf("settled style must withdraw its own notice, got %q", got)
	}
	qs.ActiveSwitchNotice.Set("Missing API key")
	setStyleSessionNotice(qs, true)
	setStyleSessionNotice(qs, false)
	if got := qs.ActiveSwitchNotice.Peek(); got != "Missing API key" {
		t.Fatalf("another notice was replaced: %q", got)
	}
}

// The locale's live voice+screen companion is the #1 Recommended card in every language,
// while DeepSeek · Flash sits directly below with honest api.deepseek.com naming and never
// deletes custom.api_key from the OS Keychain.
func TestQuickSettingsDeepSeekCardAndVoiceDefault(t *testing.T) {
	for _, lang := range AllConcreteLanguages() {
		cards := defaultQuickSettingsAIModelCards(lang)
		wantRec := "gemini_4_live"
		if defaultMultiPlatform(lang) == config.PlatformBailian {
			wantRec = "bailian_qwen38"
		}
		if cards[0].ID != wantRec || !cards[0].Recommended {
			t.Fatalf("%s: first card = %+v, want recommended %s", lang, cards[0], wantRec)
		}
		if cards[1].ID != "deepseek_flash" || cards[1].Title != "DeepSeek · Flash" || cards[1].Recommended || cards[1].Subtitle == "" {
			t.Fatalf("%s: second card = %+v", lang, cards[1])
		}
		for _, c := range cards[1:] {
			if c.Recommended {
				t.Fatalf("%s: %s is also marked recommended", lang, c.ID)
			}
		}
	}
	// The DeepSeek card switches to one vision model for chat, planning and grounding, and keeps
	// voice that runs on this machine.
	base := config.DefaultConfig()
	base.Speech.STTEnabled = true
	base.Speech.STTProvider = config.SpeechSTTOpenAICompat
	base.Speech.STTBaseURL = "http://127.0.0.1:8000/v1"
	base.Speech.STTModel = "whisper-1"
	cfg, err := quickSettingsCardConfig(base, config.PlatformDeepSeek)
	if err != nil {
		t.Fatalf("patch: %v", err)
	}
	if err := cfg.Validate(); err != nil {
		t.Fatalf("validate: %v", err)
	}
	if cfg.Planner.Model != "deepseek-flash" || !cfg.Planner.SendImage || !cfg.Grounding.Enabled || cfg.Grounding.Model != "deepseek-flash" {
		t.Fatalf("screen tasks need a vision planner and grounding: planner=%+v grounding=%+v", cfg.Planner, cfg.Grounding)
	}
	if cfg.Speech.STTBaseURL != base.Speech.STTBaseURL || !cfg.Speech.STTEnabled {
		t.Fatalf("local voice setup was dropped: %+v", cfg.Speech)
	}
	if !buildQuickSettingsAIModelCards(LangEN, cfg, nil)[1].Active {
		t.Fatal("DeepSeek card should be active after switching to DeepSeek")
	}
	// Official DeepSeek preset with deepseek-v4-pro planner on api.deepseek.com still activates the card.
	planner := cfg
	planner.Planner.Model, planner.Planner.SendImage = "deepseek-v4-pro", false
	if !buildQuickSettingsAIModelCards(LangEN, planner, nil)[1].Active {
		t.Fatal("official DeepSeek planner on api.deepseek.com should keep DeepSeek card active")
	}

	// CustomEndpointSecretKeys prefers dedicated vendor key over custom.api_key without deleting custom.api_key.
	primary, fallbacks := config.CustomEndpointSecretKeys("https://api.deepseek.com/v1")
	if primary != config.SecretKeyDeepSeekAPIKey || len(fallbacks) != 1 || fallbacks[0] != config.SecretKeyCustomAPIKey {
		t.Fatalf("CustomEndpointSecretKeys(deepseek) = %q, %v", primary, fallbacks)
	}
	// Cloud voice never follows the switch, whichever platform configured it.
	for _, url := range []string{"https://api.openai.com/v1", "https://stt.example.com/v1"} {
		cloud := config.DefaultConfig()
		cloud.Speech = base.Speech
		cloud.Speech.STTBaseURL = url
		cloud.Speech.TTSEnabled, cloud.Speech.TTSProvider, cloud.Speech.TTSBaseURL = true, config.SpeechTTSOpenAICompat, url
		left, err := quickSettingsCardConfig(cloud, config.PlatformDeepSeek)
		if err != nil || left.Speech.STTEnabled || left.Speech.TTSEnabled {
			t.Fatalf("%s: cloud voice was carried over: %+v err=%v", url, left.Speech, err)
		}
	}
	moved := cfg
	moved.Grounding.BaseURL = "https://openrouter.ai/api/v1"
	if buildQuickSettingsAIModelCards(LangEN, moved, nil)[1].Active {
		t.Fatal("grounding on another endpoint is not the card's setup")
	}
	cfg.Provider.CustomModel = "deepseek-v4-pro"
	if buildQuickSettingsAIModelCards(LangEN, cfg, nil)[1].Active {
		t.Fatal("another DeepSeek model must not light up the DeepSeek · Flash card")
	}
	cfg.Provider.CustomModel = "deepseek-flash"
	cfg.Provider.CustomBaseURL = "https://openrouter.ai/api/v1"
	if buildQuickSettingsAIModelCards(LangEN, cfg, nil)[1].Active {
		t.Fatal("another custom endpoint must not light up the DeepSeek card")
	}
}

// A small work area makes the window shorter than the page asks for. The one scroll
// container must then reach the last line.
func TestQuickSettingsRootScrollsOnAShortScreen(t *testing.T) {
	mygoui.TakeTurn(t)
	qi := NewQuickInputState(LangZH)
	qi.Mode.Set(IslandModeSettings)
	qi.QuickSettings.ConfirmingFullAuto.Set(true)
	tt := mygoui.NewTester(func() { RenderQuickInput(qi) }, 368, 420)
	defer tt.Close()
	tt.Frame()
	more := v070For(LangZH).QSMore
	tt.Scroll(mygoui.Point{X: 184, Y: 300}, 0, 2000)
	tt.Frame()
	r, ok := tt.Find(more)
	if !ok || r.Y+r.H > 420 || r.Y < 0 {
		t.Fatalf("last line not reachable by scrolling: found=%v at %+v", ok, r)
	}
}

// The interface language is picked from a list: every language is visible at once, choosing
// one applies it, and the list stays inside the floating window.
func TestQuickSettingsLanguageMenu(t *testing.T) {
	mygoui.TakeTurn(t)
	qi := NewQuickInputState(LangZH)
	qi.Mode.Set(IslandModeSettings)
	qi.QuickSettings.OnTestMicrophone = func() {}
	var chosen []Language
	qi.QuickSettings.OnLangChange = func(l Language) { chosen = append(chosen, l) }
	qi.QuickSettings.goPage(QSVoice)
	w, h := qi.DesiredSize()
	tt := mygoui.NewTester(func() { RenderQuickInput(qi) }, float32(w), float32(h))
	defer tt.Close()
	tt.Frame()
	if err := tt.Click(v070For(LangZH).QSLangLabel + ": " + nativeLanguageLabel(LangZH)); err != nil {
		t.Fatalf("open the language list: %v", err)
	}
	// The window follows the desired size, which grows while the list is open.
	grown, grownH := qi.DesiredSize()
	if grownH <= h {
		t.Fatalf("window did not grow for the list: %d -> %d", h, grownH)
	}
	tt.Resize(float32(grown), float32(grownH))
	tt.Frame()
	tt.Frame()
	closedH := h
	h = grownH
	for _, code := range AllConcreteLanguages() {
		r, ok := tt.Find(nativeLanguageLabel(code))
		if !ok || r.Y < 0 || r.Y+r.H > float32(h) || r.X < 0 || r.X+r.W > float32(w) {
			t.Errorf("%s not fully visible: found=%v at %+v in %dx%d", code, ok, r, w, h)
		}
	}
	if err := tt.Click(nativeLanguageLabel(LangJA)); err != nil {
		t.Fatalf("pick Japanese: %v", err)
	}
	tt.Frame()
	if len(chosen) != 1 || chosen[0] != LangJA || qi.QuickSettings.Lang.Peek() != LangJA {
		t.Fatalf("language not applied: callbacks=%v lang=%s", chosen, qi.QuickSettings.Lang.Peek())
	}
	if _, after := qi.DesiredSize(); after != closedH {
		t.Fatalf("window did not shrink back: %d, want %d", after, closedH)
	}
}
