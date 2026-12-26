package ui

import (
	"runtime"
	"testing"

	mygoui "github.com/egoist/mygo/ui"
)

// The drawer's window height is declared per page, so in every language the last row and the widest
// control of the root page must sit inside the window it asks for.
func TestQuickSettingsRootFitsItsWindowInEveryLanguage(t *testing.T) {
	mygoui.TakeTurn(t)
	for _, lang := range AllConcreteLanguages() {
		qi := NewQuickInputState(lang)
		qi.Mode.Set(IslandModeSettings)
		w, h := qi.DesiredSize()
		tt := mygoui.NewTester(func() { RenderQuickInput(qi) }, float32(w), float32(h))
		tt.Frame()
		_, _, both := showInLabelsForOS(lang, runtime.GOOS)
		for _, want := range []string{v070For(lang).QSMore, both} {
			r, ok := tt.Find(want)
			if !ok {
				t.Errorf("%s: %q not found", lang, want)
				continue
			}
			if r.X < 0 || r.X+r.W > float32(w)-8 || r.Y+r.H > float32(h)-8 {
				t.Errorf("%s: %q at %+v does not fit the %dx%d window", lang, want, r, w, h)
			}
		}
		tt.Close()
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
