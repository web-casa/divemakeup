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
