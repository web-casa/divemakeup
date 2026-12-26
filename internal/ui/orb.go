package ui

import (
	"math"

	s "github.com/egoist/mygo/style"
	"github.com/egoist/mygo/ui"
)

// OrbState selects the mood of 小潜 (Xiaoqian), the diver mascot.
type OrbState int

const (
	OrbIdle OrbState = iota
	OrbListening
	OrbPaused
	OrbExec
	OrbSafetyStop
	OrbStopped
	OrbThinking
	OrbSpeaking
	OrbDone
)

// The mascot is drawn on a 118-unit square, so one drawing serves the bar, the mini-orb and the pill.
const (
	xiaoqianUnits     = 118
	xiaoqianMinStroke = float32(1.2) // DIP: keeps the face readable at small sizes
)

var (
	xiaoqianBody      = s.Hex("#4A94FF")
	xiaoqianBelly     = s.Hex("#2F75E6")
	xiaoqianRestBody  = s.Hex("#7C9FC9")
	xiaoqianRestBelly = s.Hex("#5F83AE")
	xiaoqianGear      = s.Hex("#FF8A1F") // mask frame, straps and snorkel
	xiaoqianLens      = s.Hex("#EAFAFF")
	xiaoqianInk       = s.Hex("#10264D")
)

// xiaoqianArt keeps the mascot's paths so the always-visible animation allocates none per frame.
type xiaoqianArt struct {
	line ui.Path
}

// xiaoqianLively reports whether the mood moves on its own. Idle, paused, stopped and finished moods rest at 0fps.
func xiaoqianLively(st OrbState) bool {
	switch st {
	case OrbListening, OrbExec, OrbThinking, OrbSpeaking:
		return true
	}
	return false
}

// paint draws the mascot in the size×size square at (x, y). sec drives blinking and speech; pass
// animate=false for a still pose. Mood is always paired with a text label, never told by the face alone.
func (a *xiaoqianArt) paint(p *ui.Painter, x, y, size float32, st OrbState, sec float64, animate bool) {
	k := size / xiaoqianUnits
	px := func(v float32) float32 { return x + v*k }
	py := func(v float32) float32 { return y + v*k }
	stroke := func(v float32) float32 { return max(v*k, xiaoqianMinStroke) }
	rect := func(l, t, w, h float32) ui.Rect { return ui.Rect{X: px(l), Y: py(t), W: w * k, H: h * k} }
	curve := func(width float32, c s.Color, x0, y0, cx, cy, x1, y1 float32) {
		path := a.line.Reset().MoveTo(px(x0), py(y0)).QuadTo(px(cx), py(cy), px(x1), py(y1))
		p.StrokePath(path, stroke(width), c)
	}
	line := func(width float32, c s.Color, x0, y0, x1, y1 float32) {
		p.StrokePath(a.line.Reset().MoveTo(px(x0), py(y0)).LineTo(px(x1), py(y1)), stroke(width), c)
	}
	dot := func(cx, cy, rx, ry float32, c s.Color) {
		rx, ry = max(rx*k, xiaoqianMinStroke*0.7), max(ry*k, xiaoqianMinStroke*0.5)
		p.Fill(ui.Rect{X: px(cx) - rx, Y: py(cy) - ry, W: rx * 2, H: ry * 2}, c, min(rx, ry))
	}

	resting := st == OrbPaused || st == OrbStopped
	body, belly := xiaoqianBody, xiaoqianBelly
	if resting {
		body, belly = xiaoqianRestBody, xiaoqianRestBelly
	}

	// Snorkel, body, belly shade, mask straps, mask.
	p.StrokePath(a.line.Reset().MoveTo(px(98), py(60)).LineTo(px(98), py(18)).QuadTo(px(98), py(10), px(90), py(10)), stroke(9), xiaoqianGear)
	p.FillPath(a.line.Reset().Circle(px(56), py(62), 48*k), body)
	p.FillPath(a.line.Reset().MoveTo(px(18), py(88)).
		CubeTo(px(27), py(102), px(41), py(110), px(56), py(110)).
		CubeTo(px(72), py(110), px(87), py(102), px(96), py(89)).
		QuadTo(px(58), py(105), px(18), py(88)).Close(), belly)
	line(8, xiaoqianGear, 10, 50, 20, 50)
	line(8, xiaoqianGear, 92, 50, 102, 50)
	mask := rect(19, 29, 74, 42)
	p.Fill(mask, xiaoqianGear, 20*k)
	frame := max(6*k, 1.6)
	p.Fill(ui.Rect{X: mask.X + frame, Y: mask.Y + frame, W: mask.W - 2*frame, H: mask.H - 2*frame}, xiaoqianLens, 14*k)

	// Eyes. Open eyes blink for 140ms about every four seconds.
	open := float32(1)
	if animate && math.Mod(sec, 3.8) < 0.14 {
		open = 0.18
	}
	eyes := func(lx, rx, cy, r float32) {
		dot(lx, cy, r, r*open, xiaoqianInk)
		dot(rx, cy, r, r*open, xiaoqianInk)
	}
	switch st {
	case OrbListening, OrbSpeaking:
		eyes(44, 68, 51, 4.6)
	case OrbExec:
		eyes(48, 72, 53, 4.6) // looking at the work
	case OrbThinking:
		eyes(48, 72, 46, 4.6) // looking up
	case OrbSafetyStop:
		eyes(44, 68, 52, 4.6)
		line(4, xiaoqianInk, 62, 41, 72, 38)
		line(4, xiaoqianInk, 50, 41, 40, 38)
	case OrbPaused, OrbStopped:
		line(4, xiaoqianInk, 38, 53, 50, 53)
		line(4, xiaoqianInk, 62, 53, 74, 53)
	case OrbDone:
		curve(4.6, xiaoqianInk, 38, 55, 44, 44, 50, 55)
		curve(4.6, xiaoqianInk, 62, 55, 68, 44, 74, 55)
	default:
		curve(4.2, xiaoqianInk, 38, 50, 44, 58, 50, 50)
		curve(4.2, xiaoqianInk, 62, 50, 68, 58, 74, 50)
	}

	// Mouth.
	switch st {
	case OrbListening:
		dot(56, 83, 5, 6, xiaoqianInk)
	case OrbSpeaking:
		gape := float32(5)
		if animate {
			gape = 2.5 + 5*float32(math.Abs(math.Sin(sec*9)))
		}
		dot(56, 82, 8, gape, xiaoqianInk)
	case OrbExec:
		line(4, xiaoqianInk, 50, 82, 62, 82)
	case OrbThinking:
		lit := 1
		if animate {
			lit = int(sec*3.5) % 3
		}
		for i := range 3 {
			c := s.RGBA(255, 255, 255, 0.55)
			r := float32(3.6)
			if i == lit {
				c, r = s.Hex("#FFFFFF"), 5
			}
			dot(44+float32(i)*12, 83, r, r, c)
		}
	case OrbSafetyStop:
		dot(56, 84, 6, 4.5, xiaoqianInk)
	case OrbPaused, OrbStopped:
		line(4, xiaoqianInk, 51, 83, 61, 83)
	case OrbDone:
		p.FillPath(a.line.Reset().MoveTo(px(43), py(77)).QuadTo(px(56), py(98), px(69), py(77)).Close(), xiaoqianInk)
	default:
		curve(4, xiaoqianInk, 49, 80, 56, 87, 63, 80)
	}
}

// xiaoqianBob returns the vertical drift in [-1, 1]: a slow float, livelier while voice is active.
func xiaoqianBob(st OrbState, sec float64) float32 {
	if st == OrbListening || st == OrbSpeaking {
		return float32(math.Sin(sec * 3.2))
	}
	return float32(math.Sin(sec * 1.45))
}

// RenderGlacierOrb draws 小潜 on its own, without water, in a size×size box. The floating island paints
// the mascot between two waves instead (AttachDiveWater). Every motion freezes under OS or user Reduce Motion.
func RenderGlacierOrb(size float32, stateFn func() OrbState, reduceMotionFn func() bool) ui.Element {
	art := &xiaoqianArt{}
	el := ui.Box().Style(s.Width(size), s.Height(size), s.NoShrink(true)).Draw(func(p *ui.Painter, r ui.Rect) {
		if p == nil || r.Empty() {
			return
		}
		st := OrbIdle
		if stateFn != nil {
			st = stateFn()
		}
		reduce := p.ReduceMotion()
		if reduceMotionFn != nil && reduceMotionFn() {
			reduce = true
		}
		animate := !reduce && xiaoqianLively(st)
		var sec float64
		draw := func() { art.paint(p, r.X, r.Y, r.W, st, sec, animate) }
		if !animate {
			draw()
			return
		}
		sec = math.Mod(float64(p.Now().UnixNano())/1e9, 3600)
		p.AnimationFrameRate(30)
		p.Transform(ui.Translation(0, r.W*0.025*xiaoqianBob(st, sec)), draw)
	})

	if stateFn != nil {
		ui.Watch(stateFn, func(_, _ OrbState) {
			el.Repaint()
		})
	}
	if reduceMotionFn != nil {
		ui.Watch(reduceMotionFn, func(_, _ bool) {
			el.Repaint()
		})
	}
	return el
}

// renderStillOrb draws 小潜 with one fixed face, for places where the face never changes while shown.
// It is decoration: screen readers skip it.
func renderStillOrb(size float32, st OrbState) {
	art := &xiaoqianArt{}
	ui.Box().AccessHidden(true).Style(s.Width(size), s.Height(size), s.NoShrink(true)).Draw(func(p *ui.Painter, r ui.Rect) {
		if p == nil || r.Empty() {
			return
		}
		art.paint(p, r.X, r.Y, r.W, st, 0, false)
	})
}

// RenderVoiceWave draws 5 compact rounded bars pulsing smoothly while Listening is active.
func RenderVoiceWave(activeFn func() bool, reduceMotionFn func() bool) ui.Element {
	return RenderVoiceWaveWithRMS(activeFn, nil, reduceMotionFn)
}

// RenderVoiceWaveWithRMS draws 5 compact rounded bars driven by normalized real microphone RMS [0, 1].
// When rms == 0 while active, it shows a gentle low living baseline (0.22..0.34) rather than faking
// loud speech. Under Reduce Motion it renders pure in-place amplitude bars with zero AnimationFrame spin.
func RenderVoiceWaveWithRMS(activeFn func() bool, rmsFn func() float32, reduceMotionFn func() bool) ui.Element {
	el := ui.Box().Style(s.Width(26), s.Height(18), s.NoShrink(true)).Draw(func(p *ui.Painter, r ui.Rect) {
		if p == nil || r.Empty() || activeFn == nil || !activeFn() {
			return
		}
		reduce := p.ReduceMotion()
		if reduceMotionFn != nil && reduceMotionFn() {
			reduce = true
		}

		var rms float32
		if rmsFn != nil {
			v := rmsFn()
			if !math.IsNaN(float64(v)) && !math.IsInf(float64(v), 0) && v > 0 {
				if v > 1 {
					v = 1
				}
				rms = v
			}
		}

		var t float64
		if !reduce {
			if rms > 0 {
				t = float64(p.Now().UnixNano()) / 1e9 * 8.5
				p.AnimationFrame()
			} else {
				t = float64(p.Now().UnixNano()) / 1e9 * 3.0
				p.AnimationFrameRate(30) // gentle idle mic breathing needs no display-rate repaint
			}
		}

		idleBase := [5]float32{0.24, 0.30, 0.34, 0.28, 0.22}
		weights := [5]float32{0.58, 0.86, 1.0, 0.82, 0.62}
		barW := float32(3)
		gap := float32(2.5)
		totalW := float32(5)*barW + float32(4)*gap
		startX := r.X + (r.W-totalW)*0.5
		for i := 0; i < 5; i++ {
			var frac float32
			if rms <= 0 {
				frac = idleBase[i]
				if !reduce {
					breath := float32(0.5 + 0.5*math.Sin(t+float64(i)*0.9))
					frac = 0.22 + 0.12*breath*(idleBase[i]/0.34)
				}
			} else if reduce {
				frac = 0.24 + 0.76*rms*weights[i]
			} else {
				phase := float32(0.80 + 0.20*math.Sin(t+float64(i)*1.15))
				frac = 0.24 + 0.76*rms*weights[i]*phase
			}
			if frac > 1 {
				frac = 1
			}
			h := r.H * frac
			if h < 4 {
				h = 4
			}
			bar := ui.Rect{
				X: startX + float32(i)*(barW+gap),
				Y: r.Y + (r.H-h)*0.5,
				W: barW,
				H: h,
			}
			p.Fill(bar, tokAccent, barW*0.5)
		}
	})
	if activeFn != nil {
		ui.Watch(activeFn, func(_, _ bool) {
			el.Repaint()
		})
	}
	if rmsFn != nil {
		ui.Watch(rmsFn, func(_, _ float32) {
			el.Repaint()
		})
	}
	if reduceMotionFn != nil {
		ui.Watch(reduceMotionFn, func(_, _ bool) {
			el.Repaint()
		})
	}
	return el
}
