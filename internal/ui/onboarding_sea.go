package ui

import (
	"math"

	s "github.com/egoist/mygo/style"
	"github.com/egoist/mygo/ui"

	"github.com/web-casa/divemakeup/internal/control"
)

// The onboarding dives: the welcome page sits at the surface and every later page is deeper. The band of
// water above each page is decoration only and carries no text; 小潜's face in it is repeated in words by
// the heading below.

// onboardingSeaScene describes the water band above one onboarding page. A zero height means no band.
type onboardingSeaScene struct {
	depth  int // 0 surface .. 4 seabed
	height float32
	mood   OrbState
}

func onboardingSeaFor(step control.OnboardingStep, densePerms bool) onboardingSeaScene {
	switch step {
	case control.OnboardingStepWelcome:
		return onboardingSeaScene{depth: 0, height: 168, mood: OrbIdle}
	case control.OnboardingStepPermissions:
		if densePerms {
			return onboardingSeaScene{} // four permission rows need the whole page
		}
		return onboardingSeaScene{depth: 1, height: 96, mood: OrbIdle}
	case control.OnboardingStepProviderSetup:
		return onboardingSeaScene{} // the choice pages show 小潜 beside their headings instead
	case control.OnboardingStepPractice:
		return onboardingSeaScene{depth: 3, height: 80, mood: OrbListening}
	default:
		return onboardingSeaScene{depth: 4, height: 176, mood: OrbDone}
	}
}

// seaWater holds the top and bottom water colors of each depth.
var seaWater = [5][2]s.Color{
	{s.LightDark(s.Hex("#9BE0E6"), s.Hex("#116A80")), s.LightDark(s.Hex("#6CCAD5"), s.Hex("#075069"))},
	{s.LightDark(s.Hex("#AEE5EA"), s.Hex("#0E6D84")), s.LightDark(s.Hex("#7DD0DA"), s.Hex("#063F57"))},
	{s.LightDark(s.Hex("#A2E0E6"), s.Hex("#0A5570")), s.LightDark(s.Hex("#72C9D4"), s.Hex("#042C43"))},
	{s.LightDark(s.Hex("#98DBE2"), s.Hex("#084A66")), s.LightDark(s.Hex("#69C4D0"), s.Hex("#032338"))},
	{s.LightDark(s.Hex("#90D6DE"), s.Hex("#073F59")), s.LightDark(s.Hex("#62BFCC"), s.Hex("#02182A"))},
}

// The band's other colors. LightDark takes a lock, so none of them is created while painting.
var (
	seaSky      = s.LightDark(s.Hex("#EEFAFA"), s.Hex("#D5ECEC"))
	seaSun      = s.LightDark(s.Hex("#FFD27A"), s.Hex("#FFFFFF"))
	seaWaveFar  = s.LightDark(s.Hex("#C9EFF2"), s.Hex("#7CC7CD"))
	seaWaveNear = s.LightDark(s.Hex("#B1E6EB"), s.Hex("#45A9B6"))
	seaFish     = s.LightDark(s.Hex("#2F9BAC"), s.Hex("#4FB4C2"))
	seaWeed     = s.LightDark(s.Hex("#2B8F7E"), s.Hex("#0C6170"))
	seaSand     = s.LightDark(s.Hex("#E9D9AE"), s.Hex("#04263A"))
)

type onboardingSeaArt struct {
	mascot xiaoqianArt
	shape  ui.Path
}

// swell fills from a sine surface at height y down to the bottom of r.
func (a *onboardingSeaArt) swell(p *ui.Painter, r ui.Rect, y, amp float32, length, phase float64) *ui.Path {
	const step = 8
	surface := func(x float32) float32 {
		return r.Y + y + amp*float32(math.Sin(2*math.Pi*float64(x)/length+phase))
	}
	a.shape.Reset().MoveTo(r.X, r.Y+r.H).LineTo(r.X, surface(0))
	for x := float32(step); x < r.W; x += step {
		a.shape.LineTo(r.X+x, surface(x))
	}
	return a.shape.LineTo(r.X+r.W, surface(r.W)).LineTo(r.X+r.W, r.Y+r.H).Close()
}

func (a *onboardingSeaArt) paint(p *ui.Painter, r ui.Rect, scene onboardingSeaScene, sec float64, animate bool) {
	water := seaWater[min(max(scene.depth, 0), len(seaWater)-1)]
	gradient := ui.LinearGradient{From: water[0], To: water[1], Angle: 180}
	size := min(r.H*0.78, 128)
	mascotX := r.X + (r.W-size)*0.5
	mascotY := r.Y + (r.H-size)*0.42
	if animate {
		mascotY += size * 0.03 * xiaoqianBob(scene.mood, sec)
	}
	dot := func(x, y, radius float32, c s.Color) {
		p.Fill(ui.Rect{X: x - radius, Y: y - radius, W: radius * 2, H: radius * 2}, c, radius)
	}

	if scene.depth == 0 {
		p.Fill(r, seaSky, 0)
		dot(r.X+r.W*0.84, r.Y+r.H*0.27, r.H*0.12, seaSun)
		p.FillPath(a.swell(p, r, r.H*0.50, 5, 380, sec*0.7), seaWaveFar)
		p.FillPath(a.swell(p, r, r.H*0.60, 6, 253, -sec*0.9+1.7), seaWaveNear)
		a.mascot.paint(p, mascotX, mascotY-r.H*0.02, size, scene.mood, sec, animate)
		p.FillPathGradient(a.swell(p, r, r.H*0.72, 5, 300, sec+3.1), gradient)
	} else {
		p.FillGradient(r, gradient, 0)
		// Light falling from the surface, fading with depth.
		ray := s.RGBA(255, 255, 255, 0.13-0.02*float32(scene.depth))
		for _, at := range [3][2]float32{{0.22, 0.12}, {0.47, 0.06}, {0.70, 0.14}} {
			x, w := r.X+r.W*at[0], r.W*at[1]
			p.FillPath(a.shape.Reset().MoveTo(x, r.Y).LineTo(x+w, r.Y).LineTo(x+w-70, r.Y+r.H).LineTo(x-110, r.Y+r.H).Close(), ray)
		}
		// Bubbles rise from 小潜's snorkel.
		for i, radius := range [3]float32{5, 3.5, 2.5} {
			rise := float32(math.Mod(sec*0.22+float64(i)/3, 1))
			dot(mascotX+size+6+float32(i)*7, mascotY+size*0.2-rise*r.H*0.4, radius, s.RGBA(255, 255, 255, 0.55))
		}
		if scene.depth == 1 {
			drift := float32(math.Sin(sec*0.6)) * 6
			for _, f := range [3][3]float32{{0.14, 0.42, 1}, {0.20, 0.64, 0.75}, {0.80, 0.55, 0.85}} {
				x, y, k := r.X+r.W*f[0]+drift, r.Y+r.H*f[1], f[2]
				p.FillPath(a.shape.Reset().MoveTo(x, y).QuadTo(x+12*k, y-11*k, x+25*k, y).LineTo(x+33*k, y-5*k).
					LineTo(x+33*k, y+5*k).LineTo(x+25*k, y).QuadTo(x+12*k, y+11*k, x, y).Close(), seaFish)
			}
		}
		if scene.depth >= 4 {
			for i, at := range [3]float32{0.86, 0.89, 0.93} {
				x, h := r.X+r.W*at, r.H*(0.30+0.08*float32(i%2))
				sway := float32(math.Sin(sec*0.9+float64(i))) * 4
				p.StrokePath(a.shape.Reset().MoveTo(x, r.Y+r.H).CubeTo(x-12, r.Y+r.H-h*0.4, x+10, r.Y+r.H-h*0.7, x+sway, r.Y+r.H-h), 6, seaWeed)
			}
			p.FillPath(a.swell(p, r, r.H*0.84, 6, 420, 0.8), seaSand)
		}
		a.mascot.paint(p, mascotX, mascotY, size, scene.mood, sec, animate)
	}
	// The band ends in a swell of the page's own color, so the water flows into the page.
	p.FillPath(a.swell(p, r, r.H-7, 4, 210, sec*0.8), tokCanvas)
}

// renderOnboardingSea lays out the water band of scene across the window.
func renderOnboardingSea(scene onboardingSeaScene, reduceFn func() bool) {
	if scene.height <= 0 {
		return
	}
	art := &onboardingSeaArt{}
	reduced := false
	el := ui.Box().AccessHidden(true).Style(s.Width(s.Fill), s.Height(scene.height), s.NoShrink(true))
	if reduceFn != nil {
		ui.Watch(reduceFn, func(next, _ bool) {
			reduced = next
			el.Repaint()
		})
	}
	el.Draw(func(p *ui.Painter, r ui.Rect) {
		if p == nil || r.Empty() {
			return
		}
		animate := !reduced && !p.ReduceMotion()
		var sec float64
		if animate {
			sec = math.Mod(float64(p.Now().UnixNano())/1e9, 3600)
			p.AnimationFrameRate(30)
		}
		p.Clip(r, 0, func() { art.paint(p, r, scene, sec, animate) })
	})
}
