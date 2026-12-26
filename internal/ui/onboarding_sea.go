package ui

import (
	"math"

	s "github.com/egoist/mygo/style"
	"github.com/egoist/mygo/ui"

	"github.com/web-casa/divemakeup/internal/control"
)

// The onboarding dives: the welcome page sits at the surface and every later page is deeper. The band of
// water above each page is decoration only and carries no text; 小潜's face in it is repeated in words by
// the heading below. It is drawn from scratch in Go, so it stays sharp at any scale, follows the theme
// (a sunny sea in the light theme, a moonlit one in the dark) and stands still under Reduce Motion.

// onboardingSeaScene describes the water band above one onboarding page. A zero height means no band.
type onboardingSeaScene struct {
	depth  int     // 0 surface .. 4 seabed
	height float32 // the least the band takes; it grows into whatever the page below leaves free
	most   float32 // and never past this
	mood   OrbState
	radius float32 // corner radius when the scene sits inside a page
	still  bool    // never animates, for windows that should not repaint on their own
}

func onboardingSeaFor(step control.OnboardingStep, densePerms bool) onboardingSeaScene {
	switch step {
	case control.OnboardingStepWelcome:
		return onboardingSeaScene{depth: 0, height: 168, most: 440, mood: OrbIdle}
	case control.OnboardingStepPermissions:
		if densePerms {
			return onboardingSeaScene{} // four permission rows need the whole page
		}
		return onboardingSeaScene{depth: 1, height: 96, most: 300, mood: OrbIdle}
	case control.OnboardingStepProviderSetup:
		return onboardingSeaScene{} // the choice pages show 小潜 beside their headings instead
	case control.OnboardingStepPractice:
		return onboardingSeaScene{depth: 3, height: 80, most: 260, mood: OrbListening}
	default:
		return onboardingSeaScene{depth: 4, height: 176, most: 400, mood: OrbDone}
	}
}

// seaWater holds the top and bottom water colors of each depth.
var seaWater = [5][2]s.Color{
	{s.LightDark(s.Hex("#8EDCE4"), s.Hex("#126078")), s.LightDark(s.Hex("#3DAFC2"), s.Hex("#06354B"))},
	{s.LightDark(s.Hex("#A6E4EA"), s.Hex("#106B83")), s.LightDark(s.Hex("#55C0CF"), s.Hex("#063F57"))},
	{s.LightDark(s.Hex("#99DCE4"), s.Hex("#0A5570")), s.LightDark(s.Hex("#46B4C6"), s.Hex("#042C43"))},
	{s.LightDark(s.Hex("#8DD6E0"), s.Hex("#0A5673")), s.LightDark(s.Hex("#3CA9BE"), s.Hex("#032A41"))},
	{s.LightDark(s.Hex("#82CFDB"), s.Hex("#084A66")), s.LightDark(s.Hex("#38A2B8"), s.Hex("#032036"))},
}

// The scene's other colors. LightDark takes a lock, so none of them is created while painting.
var (
	seaSkyTop     = s.LightDark(s.Hex("#CFEFF8"), s.Hex("#04202F"))
	seaSkyLow     = s.LightDark(s.Hex("#FFF4DF"), s.Hex("#145066"))
	seaSun        = s.LightDark(s.Hex("#FFC65C"), s.Hex("#EAF6F4"))
	seaSunGlow    = s.LightDark(s.RGBA(255, 198, 92, 0.42), s.RGBA(214, 244, 244, 0.22))
	seaCloud      = s.LightDark(s.RGBA(255, 255, 255, 0.92), s.RGBA(150, 205, 215, 0.14))
	seaIsle       = s.LightDark(s.Hex("#7CC3BB"), s.Hex("#0C3B4C"))
	seaSail       = s.LightDark(s.Hex("#FF8A1F"), s.Hex("#FFB066"))
	seaHull       = s.LightDark(s.Hex("#10506B"), s.Hex("#CDE9EC"))
	seaWaveFar    = s.LightDark(s.Hex("#A9E4EA"), s.Hex("#1B6B80"))
	seaWaveNear   = s.LightDark(s.Hex("#7DD3DD"), s.Hex("#12586E"))
	seaFoam       = s.LightDark(s.RGBA(255, 255, 255, 0.62), s.RGBA(190, 240, 242, 0.30))
	seaGlint      = s.LightDark(s.RGBA(255, 255, 255, 0.90), s.RGBA(220, 248, 248, 0.55))
	seaFishTeal   = s.LightDark(s.Hex("#1F8CA0"), s.Hex("#54BAC8"))
	seaFishCoral  = s.LightDark(s.Hex("#FF7A59"), s.Hex("#E9846A"))
	seaFishGold   = s.LightDark(s.Hex("#FFB02E"), s.Hex("#E3B25A"))
	seaFishEye    = s.LightDark(s.Hex("#08364A"), s.Hex("#021824"))
	seaWeedBack   = s.LightDark(s.RGBA(31, 122, 112, 0.50), s.RGBA(20, 116, 112, 0.45))
	seaWeed       = s.LightDark(s.Hex("#23907B"), s.Hex("#127069"))
	seaSandBack   = s.LightDark(s.Hex("#D9C593"), s.Hex("#062B3C"))
	seaSand       = s.LightDark(s.Hex("#F0DFB3"), s.Hex("#0B3649"))
	seaPebble     = s.LightDark(s.Hex("#C9B27E"), s.Hex("#174A5C"))
	seaCoral      = s.LightDark(s.Hex("#FF8266"), s.Hex("#C8705F"))
	seaStarfish   = s.LightDark(s.Hex("#FF9D3C"), s.Hex("#D68F48"))
	seaShell      = s.LightDark(s.Hex("#FFF4E2"), s.Hex("#9BC0C4"))
	seaBubbleRim  = s.LightDark(s.RGBA(255, 255, 255, 0.85), s.RGBA(200, 244, 246, 0.55))
	seaBubbleFill = s.LightDark(s.RGBA(255, 255, 255, 0.22), s.RGBA(200, 244, 246, 0.10))
)

type onboardingSeaArt struct {
	mascot xiaoqianArt
	shape  ui.Path
}

// seaFrame is one paint of the band: where, when and whether it moves.
type seaFrame struct {
	a   *onboardingSeaArt
	p   *ui.Painter
	r   ui.Rect
	sec float64
}

// wave is a slow oscillation in [-1, 1]; the phase keeps neighbours out of step.
func (f seaFrame) wave(speed, phase float64) float32 { return float32(math.Sin(f.sec*speed + phase)) }

func (f seaFrame) x(fx float32) float32 { return f.r.X + f.r.W*fx }
func (f seaFrame) y(fy float32) float32 { return f.r.Y + f.r.H*fy }

func (f seaFrame) disc(x, y, radius float32, c s.Color) {
	f.p.FillPath(f.a.shape.Reset().Circle(x, y, radius), c)
}

// glow is a soft round light fading to nothing at radius.
func (f seaFrame) glow(x, y, radius float32, c s.Color) {
	f.p.FillRadialGradient(ui.Rect{X: x - radius, Y: y - radius, W: radius * 2, H: radius * 2},
		ui.RadialGradient{Radius: radius, Stops: []ui.GradientStop{{Color: c, At: 0}, {Color: c.Alpha(0), At: 1}}}, radius)
}

// surface is the height of a sine swell at x.
func (f seaFrame) surface(x, y, amp float32, length, phase float64) float32 {
	return y + amp*float32(math.Sin(2*math.Pi*float64(x-f.r.X)/length+phase))
}

// swell fills from a sine surface at height y (DIPs below the band's top) to the band's bottom.
func (f seaFrame) swell(y, amp float32, length, phase float64) *ui.Path {
	const step = 6
	r, top := f.r, f.r.Y+y
	path := f.a.shape.Reset().MoveTo(r.X, r.Y+r.H).LineTo(r.X, f.surface(r.X, top, amp, length, phase))
	for x := float32(step); x < r.W; x += step {
		path.LineTo(r.X+x, f.surface(r.X+x, top, amp, length, phase))
	}
	return path.LineTo(r.X+r.W, f.surface(r.X+r.W, top, amp, length, phase)).LineTo(r.X+r.W, r.Y+r.H).Close()
}

// crest strokes the foam line along the same surface as swell.
func (f seaFrame) crest(y, amp float32, length, phase float64, width float32) {
	const step = 6
	r, top := f.r, f.r.Y+y
	path := f.a.shape.Reset().MoveTo(r.X, f.surface(r.X, top, amp, length, phase))
	for x := float32(step); x < r.W+step; x += step {
		path.LineTo(r.X+x, f.surface(r.X+x, top, amp, length, phase))
	}
	f.p.StrokePath(path, width, seaFoam)
}

func (f seaFrame) cloud(x, y, k float32) {
	f.p.Fill(ui.Rect{X: x - 34*k, Y: y, W: 68 * k, H: 16 * k}, seaCloud, 8*k)
	f.p.Fill(ui.Rect{X: x - 20*k, Y: y - 10*k, W: 26 * k, H: 22 * k}, seaCloud, 11*k)
	f.p.Fill(ui.Rect{X: x - 2*k, Y: y - 6*k, W: 22 * k, H: 18 * k}, seaCloud, 9*k)
}

// mascotPlace is 小潜's square in the band: centered, and growing with the band.
func (f seaFrame) mascotPlace(depth int) (x, y, size float32) {
	size = min(f.r.H*0.74, 168)
	if depth == 0 {
		size = min(f.r.H*0.56, 180)
		return f.x(0.5) - size/2, f.y(0.645) - size*0.74, size
	}
	return f.x(0.5) - size/2, f.y(0.45) - size/2, size
}

// surfaceScene is the welcome page: sky, a far island and boat, three swells and 小潜 afloat.
func (f seaFrame) surfaceScene(mood OrbState, animate bool) {
	p, r := f.p, f.r
	dark := p.Theme().Dark
	horizon := r.H * 0.52
	p.FillGradient(ui.Rect{X: r.X, Y: r.Y, W: r.W, H: horizon + 24}, ui.LinearGradient{From: seaSkyTop, To: seaSkyLow, Angle: 180}, 0)

	// Sun by day, moon and stars by night.
	sunX, sunY, sun := f.x(0.82), f.y(0.22), max(min(r.H*0.085, 26), 12)
	if dark {
		for i := range 22 {
			fx := float32(math.Mod(float64(i)*0.6180339, 1))
			fy := float32(math.Mod(float64(i)*0.3819, 0.42)) + 0.03
			twinkle := 0.5 + 0.5*f.wave(1.3, float64(i)*2.1)
			f.disc(f.x(fx), f.y(fy), 0.8+0.7*twinkle, seaGlint.Alpha(0.25+0.6*twinkle))
		}
	}
	f.glow(sunX, sunY, sun*3.4, seaSunGlow)
	f.disc(sunX, sunY, sun, seaSun)
	if dark {
		f.disc(sunX-sun*0.42, sunY-sun*0.30, sun*0.82, seaSkyTop.Alpha(0.92))
	}
	for i, c := range [3][3]float32{{0.14, 0.20, 1}, {0.37, 0.10, 0.66}, {0.70, 0.34, 0.74}} {
		drift := f.wave(0.11, float64(i)*1.9) * 14
		f.cloud(f.x(c[0])+drift, f.y(c[1]), c[2]*min(r.H/220, 1.35))
	}

	// A far island and a boat on the horizon.
	k := min(r.H/200, 1.5)
	ix, iy := f.x(0.12), r.Y+horizon+6
	p.FillPath(f.a.shape.Reset().MoveTo(ix-62*k, iy+10).QuadTo(ix-30*k, iy-34*k, ix, iy-14*k).
		QuadTo(ix+22*k, iy-28*k, ix+64*k, iy+10).Close(), seaIsle)
	bx, by := f.x(0.27)+f.wave(0.16, 0)*18, r.Y+horizon+2+f.wave(1.1, 0.4)*1.5
	p.FillPath(f.a.shape.Reset().MoveTo(bx, by-30*k).LineTo(bx+15*k, by-5*k).LineTo(bx, by-5*k).Close(), seaSail)
	p.FillPath(f.a.shape.Reset().MoveTo(bx-3*k, by-24*k).LineTo(bx-3*k, by-5*k).LineTo(bx-13*k, by-5*k).Close(), seaGlint)
	p.FillPath(f.a.shape.Reset().MoveTo(bx-18*k, by-3*k).LineTo(bx+20*k, by-3*k).LineTo(bx+12*k, by+5*k).LineTo(bx-10*k, by+5*k).Close(), seaHull)

	water := seaWater[0]
	p.FillPath(f.swell(horizon+4, 3, 210, f.sec*0.6), seaWaveFar)
	f.crest(horizon+4, 3, 210, f.sec*0.6, 1.5)

	// Glitter under the sun or moon.
	for i := range 7 {
		y := r.Y + horizon + 14 + float32(i)*r.H*0.028
		w := (26 - float32(i)*2.4) * k * (0.7 + 0.3*f.wave(2.2, float64(i)*1.7))
		p.Fill(ui.Rect{X: sunX - w/2 + f.wave(1.4, float64(i))*5, Y: y, W: w, H: 2.2}, seaGlint.Alpha(0.85-0.1*float32(i)), 1.1)
	}

	p.FillPath(f.swell(r.H*0.63, 5, 300, -f.sec*0.8+1.7), seaWaveNear)
	f.crest(r.H*0.63, 5, 300, -f.sec*0.8+1.7, 2)

	mx, my, size := f.mascotPlace(0)
	if animate {
		my += size * 0.028 * xiaoqianBob(mood, f.sec)
	}
	f.a.mascot.paint(p, mx, my, size, mood, f.sec, animate)

	p.FillPathGradient(f.swell(r.H*0.71, 6, 340, f.sec+3.1), ui.LinearGradient{From: water[0], To: water[1], Angle: 180, Oklab: true})
	f.crest(r.H*0.71, 6, 340, f.sec+3.1, 2)

	// Ripples where 小潜 breaks the surface, and drops of light on the water.
	for i := range 2 {
		grow := float32(math.Mod(f.sec*0.35+float64(i)*0.5, 1))
		w := size * (0.95 + 0.5*grow)
		y := r.Y + r.H*0.75 + float32(i)*7
		p.StrokePath(f.a.shape.Reset().MoveTo(f.x(0.5)-w/2, y).QuadTo(f.x(0.5), y+9, f.x(0.5)+w/2, y), 1.6, seaGlint.Alpha(0.75*(1-grow)))
	}
	for i := range 14 {
		fx := float32(math.Mod(float64(i)*0.6180339+0.07, 1))
		fy := 0.80 + float32(math.Mod(float64(i)*0.2763, 0.14))
		on := max(f.wave(1.7, float64(i)*2.6), 0)
		p.Fill(ui.Rect{X: f.x(fx), Y: f.y(fy), W: 9 + 10*on, H: 2}, seaGlint.Alpha(0.2+0.5*on), 1)
	}
}

// fish draws a fish of length l heading left (dir -1) or right (dir 1) with a beating tail.
func (f seaFrame) fish(x, y, l, dir float32, c s.Color, phase float64) {
	beat := f.wave(7, phase) * l * 0.08
	h := l * 0.30
	f.p.FillPath(f.a.shape.Reset().MoveTo(x-dir*l*0.30, y).LineTo(x-dir*l*0.58, y-h*0.8+beat).
		QuadTo(x-dir*l*0.46, y+beat, x-dir*l*0.58, y+h*0.8+beat).Close(), c)
	f.p.FillPath(f.a.shape.Reset().MoveTo(x+dir*l*0.50, y).QuadTo(x+dir*l*0.12, y-h*1.5, x-dir*l*0.36, y).
		QuadTo(x+dir*l*0.12, y+h*1.5, x+dir*l*0.50, y).Close(), c)
	f.disc(x+dir*l*0.26, y-h*0.18, max(l*0.05, 1.3), seaFishEye)
}

// weed is a tapered ribbon growing up from (x, base) that sways in the current.
func (f seaFrame) weed(x, base, h, width float32, c s.Color, phase float64) {
	sway := f.wave(0.9, phase) * h * 0.09
	f.p.FillPath(f.a.shape.Reset().MoveTo(x-width, base).
		CubeTo(x-width*2.4, base-h*0.35, x+width*1.6+sway*0.5, base-h*0.65, x+sway, base-h).
		CubeTo(x+width*2.6+sway*0.5, base-h*0.62, x-width*0.8, base-h*0.34, x+width, base).Close(), c)
}

func (f seaFrame) bubble(x, y, radius float32) {
	f.disc(x, y, radius, seaBubbleFill)
	f.p.StrokePath(f.a.shape.Reset().Circle(x, y, radius), 1.2, seaBubbleRim)
	f.disc(x-radius*0.34, y-radius*0.34, radius*0.22, seaGlint)
}

// underwater is every page below the surface; deeper pages lose light and reach the seabed.
func (f seaFrame) underwater(depth int, mood OrbState, animate bool) {
	p, r := f.p, f.r
	water := seaWater[min(max(depth, 0), len(seaWater)-1)]
	p.FillGradient(r, ui.LinearGradient{From: water[0], To: water[1], Angle: 180, Oklab: true}, 0)

	// Light falling from the surface, swaying and fading with depth.
	bright := 0.30 - 0.04*float32(depth)
	for i, ray := range [5][2]float32{{0.10, 0.05}, {0.24, 0.10}, {0.46, 0.05}, {0.62, 0.12}, {0.84, 0.07}} {
		x, w := f.x(ray[0])+f.wave(0.35, float64(i)*1.6)*14, r.W*ray[1]
		lean := r.H * 0.55
		p.FillPathGradient(f.a.shape.Reset().MoveTo(x, r.Y).LineTo(x+w*0.6, r.Y).LineTo(x+w-lean, r.Y+r.H).LineTo(x-w*0.5-lean, r.Y+r.H).Close(),
			ui.LinearGradient{From: s.RGBA(255, 255, 255, bright), To: s.RGBA(255, 255, 255, 0), Angle: 180})
	}
	f.glow(f.x(0.5), r.Y, r.W*0.34, s.RGBA(255, 255, 255, bright*0.7))

	// Plankton drifting upward.
	for i := range 34 {
		fx := float32(math.Mod(float64(i)*0.6180339, 1))
		fy := float32(math.Mod(float64(i)*0.3819+1-math.Mod(f.sec*0.012*float64(1+i%3), 1), 1))
		f.disc(f.x(fx)+f.wave(0.7, float64(i))*4, f.y(fy), 0.7+float32(i%3)*0.45, s.RGBA(255, 255, 255, 0.16+0.08*float32(i%3)))
	}

	mx, my, size := f.mascotPlace(depth)
	if animate {
		my += size * 0.03 * xiaoqianBob(mood, f.sec)
	}
	k := min(max(r.H/150, 0.7), 1.6)

	switch {
	case depth <= 1:
		drift := f.wave(0.45, 0) * 16
		for i, at := range [5][3]float32{{0.10, 0.38, 1.0}, {0.17, 0.62, 0.72}, {0.23, 0.44, 0.58}, {0.06, 0.66, 0.5}, {0.13, 0.20, 0.45}} {
			f.fish(f.x(at[0])+drift, f.y(at[1])+f.wave(1.2, float64(i))*3, 34*at[2]*k, 1, seaFishTeal, float64(i))
		}
		f.fish(f.x(0.82)-drift, f.y(0.34), 36*k, -1, seaFishCoral, 1.3)
		f.fish(f.x(0.90)-drift*0.6, f.y(0.58), 24*k, -1, seaFishGold, 2.4)
	case depth == 3:
		drift := f.wave(0.4, 1) * 14
		f.fish(f.x(0.14)+drift, f.y(0.46), 34*k, 1, seaFishGold, 0.3)
		f.fish(f.x(0.22)+drift*0.7, f.y(0.66), 22*k, 1, seaFishTeal, 1.1)
		f.fish(f.x(0.82)-drift, f.y(0.42), 30*k, -1, seaFishCoral, 2.0)
		for i, fx := range [4]float32{0.035, 0.065, 0.945, 0.975} {
			f.weed(f.x(fx), r.Y+r.H, r.H*(0.52+0.12*float32(i%2)), 5*k, seaWeed, float64(i))
		}
	default:
		f.seabed(k)
		drift := f.wave(0.4, 2) * 14
		f.fish(f.x(0.15)+drift, f.y(0.30), 36*k, 1, seaFishCoral, 0.8)
		f.fish(f.x(0.21)+drift*0.8, f.y(0.45), 22*k, 1, seaFishGold, 1.9)
		f.fish(f.x(0.80)-drift, f.y(0.24), 28*k, -1, seaFishTeal, 2.7)
	}

	// Bubbles rise from 小潜's snorkel; the finished page sends up a whole cheer of them.
	sx, sy := mx+size*0.90, my+size*0.08
	for i, radius := range [3]float32{5.5, 4, 3} {
		rise := float32(math.Mod(f.sec*0.22+float64(i)/3, 1))
		f.bubble(sx+float32(i)*6+f.wave(2, float64(i))*3, sy-rise*(sy-r.Y), radius*min(k, 1.2))
	}
	if depth >= 4 {
		for i := range 10 {
			side := float32(1)
			if i%2 == 0 {
				side = -1
			}
			rise := float32(math.Mod(f.sec*0.11+float64(i)*0.137, 1))
			x := f.x(0.5) + side*(size*0.62+float32(i%5)*16) + f.wave(1.4, float64(i))*5
			f.bubble(x, f.y(0.82)-rise*r.H*0.80, 2.2+float32(i%4))
		}
	}

	f.a.mascot.paint(p, mx, my, size, mood, f.sec, animate)
}

// seabed lays two dunes with weed, coral, a starfish and a shell.
func (f seaFrame) seabed(k float32) {
	p, r := f.p, f.r
	bottom := r.Y + r.H
	p.FillPath(f.swell(r.H*0.80, 9, 330, 2.2), seaSandBack)
	for i, at := range [4][2]float32{{0.05, 0.40}, {0.09, 0.28}, {0.90, 0.44}, {0.945, 0.32}} {
		f.weed(f.x(at[0]), bottom, r.H*at[1], 6*k, seaWeedBack, float64(i)*1.4)
	}
	p.FillPath(f.swell(r.H*0.87, 6, 420, 0.8), seaSand)
	for i, at := range [3][2]float32{{0.025, 0.26}, {0.87, 0.30}, {0.975, 0.22}} {
		f.weed(f.x(at[0]), bottom, r.H*at[1], 5*k, seaWeed, float64(i)*2.3+1)
	}

	// Coral: rounded branches.
	branch := func(x0, y0, cx, cy, x1, y1, w float32) {
		p.StrokePath(f.a.shape.Reset().MoveTo(x0, y0).QuadTo(cx, cy, x1, y1), w, seaCoral)
		f.disc(x1, y1, w/2, seaCoral)
	}
	cx, cy := f.x(0.78), f.y(0.93)
	branch(cx, cy, cx, cy-18*k, cx-3*k, cy-34*k, 8*k)
	branch(cx-1*k, cy-12*k, cx-18*k, cy-16*k, cx-18*k, cy-28*k, 6*k)
	branch(cx, cy-18*k, cx+17*k, cy-20*k, cx+16*k, cy-32*k, 6*k)

	// Starfish.
	sx, sy, outer := f.x(0.24), f.y(0.915), 14*k
	star := f.a.shape.Reset()
	for i := range 10 {
		radius := outer
		if i%2 == 1 {
			radius = outer * 0.48
		}
		a := float64(i)*math.Pi/5 - math.Pi/2 + 0.25
		x, y := sx+radius*float32(math.Cos(a)), sy+radius*float32(math.Sin(a))
		if i == 0 {
			star.MoveTo(x, y)
		} else {
			star.LineTo(x, y)
		}
	}
	p.FillPath(star.Close(), seaStarfish)

	// Shell and pebbles.
	hx, hy := f.x(0.33), f.y(0.95)
	p.FillPath(f.a.shape.Reset().MoveTo(hx-13*k, hy).CubeTo(hx-12*k, hy-18*k, hx+12*k, hy-18*k, hx+13*k, hy).Close(), seaShell)
	for _, dx := range [3]float32{-7, 0, 7} {
		p.StrokePath(f.a.shape.Reset().MoveTo(hx+dx*0.4*k, hy-1).LineTo(hx+dx*k, hy-11*k), 1.2, seaPebble)
	}
	for i, at := range [5][2]float32{{0.15, 0.95}, {0.38, 0.93}, {0.60, 0.96}, {0.68, 0.92}, {0.93, 0.95}} {
		w := float32(9+(i%3)*4) * k
		p.Fill(ui.Rect{X: f.x(at[0]), Y: f.y(at[1]), W: w, H: w * 0.55}, seaPebble, w*0.275)
	}
}

func (a *onboardingSeaArt) paint(p *ui.Painter, r ui.Rect, scene onboardingSeaScene, sec float64, animate bool) {
	f := seaFrame{a: a, p: p, r: r, sec: sec}
	if scene.depth == 0 {
		f.surfaceScene(scene.mood, animate)
	} else {
		f.underwater(scene.depth, scene.mood, animate)
	}
	// The band ends in a swell of the page's own color, so the water flows into the page.
	p.FillPath(f.swell(r.H-8, 4, 210, sec*0.8), tokCanvas)
}

// renderOnboardingSea lays out the water band of scene across the window. It grows far faster than the
// page below it, so free height goes to the sea, while a page that needs the room keeps all of it.
func renderOnboardingSea(scene onboardingSeaScene, reduceFn func() bool) {
	if scene.height <= 0 {
		return
	}
	art := &onboardingSeaArt{}
	reduced := false
	el := ui.Box().AccessHidden(true).Style(
		s.Width(s.Fill), s.Basis(scene.height), s.MinHeight(scene.height), s.MaxHeight(scene.most),
		s.Grow(1000), s.NoShrink(true),
	)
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
		animate := !scene.still && !reduced && !p.ReduceMotion()
		var sec float64
		if animate {
			sec = math.Mod(float64(p.Now().UnixNano())/1e9, 3600)
			p.AnimationFrameRate(30)
		}
		p.Clip(r, scene.radius, func() { art.paint(p, r, scene, sec, animate) })
		if scene.radius > 0 {
			// The antialiased clip would leave a hairline of water under the closing swell.
			p.Fill(ui.Rect{X: r.X - 1, Y: r.Y + r.H - 2, W: r.W + 2, H: 3}, tokCanvas, 0)
		}
	})
}
