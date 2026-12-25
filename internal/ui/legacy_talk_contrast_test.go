package ui

import (
	"testing"
	"time"

	s "github.com/egoist/mygo/style"
	mygoui "github.com/egoist/mygo/ui"

	"github.com/web-casa/divemakeup/internal/control"
)

// The wide bar's talk button turns into a pale fill as soon as the microphone starts connecting, so
// its label and icon must change ink at the same moment, not only once listening begins.
func TestLegacyTalkButtonStaysReadableWhileConnecting(t *testing.T) {
	mygoui.TakeTurn(t)
	for _, mode := range []ThemeMode{ThemeLight, ThemeDark} {
		lb := NewLiveBarState(LangZH, 1)
		lb.Theme.Set(mode)
		lb.ReduceMotion.Set(true)
		lb.Phase.Set(control.SessionPhaseActive)
		tt := mygoui.NewTester(func() { RenderLiveBar(lb) }, liveBarWindowWidth, liveBarCompactH)
		tt.Frame()
		lb.VoiceConnecting.Set(true)
		tt.Advance(200 * time.Millisecond)
		tt.Frame()
		rect, ok := tt.Find(copyFor(LangZH).PTTIdle)
		if !ok {
			t.Fatalf("%s: talk button not found, texts=%v", mode, tt.Texts())
		}
		img := tt.Image()
		var darkest, lightest s.Color
		for y := int(rect.Y) + 6; y < int(rect.Y+rect.H)-6; y++ {
			for x := int(rect.X) + 14; x < int(rect.X+rect.W)-14; x++ {
				c := img.RGBAAt(x, y)
				px := s.Color{R: c.R, G: c.G, B: c.B, A: 255}
				if darkest.A == 0 || relativeLuminance(px) < relativeLuminance(darkest) {
					darkest = px
				}
				if lightest.A == 0 || relativeLuminance(px) > relativeLuminance(lightest) {
					lightest = px
				}
			}
		}
		if ratio := wcagContrastRatio(darkest, lightest); ratio < 3 {
			t.Errorf("%s: talk button label contrast %.2f while connecting, want >= 3", mode, ratio)
		}
		tt.Close()
	}
}
