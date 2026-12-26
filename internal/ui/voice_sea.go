package ui

import (
	"encoding/binary"
	"math"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	s "github.com/egoist/mygo/style"
	"github.com/egoist/mygo/ui"
)

// Floating island tokens. The island is a strip of sea: a clear surface with two opaque waves in it.
// Text sits on top of the waves, so every wave color keeps ≥ 4.5:1 with tokSkyInk.
var (
	tokSkySurface = s.LightDark(s.Hex("#F4FCFD"), s.Hex("#063A50"))
	tokSkyRim     = s.LightDark(s.RGBA(6, 58, 80, 0.26), s.RGBA(164, 235, 239, 0.34))
	tokSkyInk     = tokInkPrimary
	tokSkyMuted   = tokInkSecondary
	tokSkyFoam    = tokAccent
)

// seaDesignHeight is the island height the wave depths below are given for.
const seaDesignHeight = 44

type seaLayer struct {
	fill      s.Color
	fillAlpha float32
	rest      float32 // DIP from the top of the island to the calm surface
	high      float32 // same, at full voice
	restAmp   float32 // wave amplitude at rest, DIP
	liveAmp   float32 // wave amplitude at full voice, DIP
	waveLen   float64 // DIP per wave
	speed     float64 // radians per second
	phase     float64
}

// seaLayers runs back to front: 小潜 swims behind the last layer and in front of the others.
var seaLayers = [2]seaLayer{
	{fill: s.LightDark(s.Hex("#BFE9EE"), s.Hex("#146577")), fillAlpha: 1, rest: 28, high: 15, restAmp: 2.4, liveAmp: 9, waveLen: 124, speed: 1.0, phase: 0.4},
	{fill: s.LightDark(s.Hex("#A5DFE6"), s.Hex("#0F5567")), fillAlpha: 1, rest: 33, high: 29, restAmp: 1.8, liveAmp: 5, waveLen: 92, speed: -1.4, phase: 1.8},
}

const (
	seaStepDIP     float32 = 6
	seaQuietLevel  float32 = 0.10 // an open microphone in a silent room still shows living water
	seaMaxFrameGap         = 100 * time.Millisecond

	seaThinkLevel float32 = 0.16 // calm water while the model works
	seaGlowAlpha  float32 = 0.28 // track of the passing light while thinking
	seaGlowPeriod         = 1.7  // seconds per pass
)

// seaMood selects what the water tells the user.
type seaMood uint8

const (
	seaIdle      seaMood = iota // calm resting water
	seaListening                // waves follow the voice
	seaThinking                 // working on it: calm water with a passing light
)

// SeaBands carries normalized low/mid/high acoustic band energies in [0, 1]: low moves the back wave,
// mid and high move the front one.
type SeaBands struct {
	Low  float32
	Mid  float32
	High float32
}

const (
	seaDefaultSampleRate = 16000
	seaLowCutoffHz       = 300.0
	seaMidCutoffHz       = 1800.0
	seaBandAttackTau     = 55 * time.Millisecond
	seaBandReleaseTau    = 260 * time.Millisecond
	seaBandQuantMax      = 1023
)

// BandEnergyExtractor decomposes mono PCM16LE audio into 3 frequency bands (low, mid, high)
// using lightweight first-order RC filters with smooth attack/release envelopes.
// Zero external dependencies and zero heap allocations per frame.
type BandEnergyExtractor struct {
	sampleRate int
	alphaLow   float64
	alphaMid   float64
	lpLow      float64
	lpMid      float64
	smoothed   SeaBands
	hasSample  bool
}

// NewBandEnergyExtractor constructs a 3-band energy extractor for sampleRate Hz (defaults to 16kHz).
func NewBandEnergyExtractor(sampleRate int) *BandEnergyExtractor {
	e := &BandEnergyExtractor{}
	e.configure(sampleRate)
	return e
}

func (e *BandEnergyExtractor) configure(sampleRate int) {
	if sampleRate <= 0 {
		sampleRate = seaDefaultSampleRate
	}
	if e.sampleRate == sampleRate {
		return
	}
	e.sampleRate = sampleRate
	e.alphaLow = 1.0 - math.Exp(-2.0*math.Pi*seaLowCutoffHz/float64(sampleRate))
	e.alphaMid = 1.0 - math.Exp(-2.0*math.Pi*seaMidCutoffHz/float64(sampleRate))
}

// Reset zeroes filter state and smoothed band envelopes.
func (e *BandEnergyExtractor) Reset() {
	if e == nil {
		return
	}
	e.lpLow = 0
	e.lpMid = 0
	e.smoothed = SeaBands{}
	e.hasSample = false
}

// FeedPCM16 computes smoothed (low, mid, high) normalized energies in [0, 1] from one mono PCM16LE frame.
func (e *BandEnergyExtractor) FeedPCM16(pcm []byte, sampleRate int) SeaBands {
	if e == nil {
		return SeaBands{}
	}
	e.configure(sampleRate)
	n := len(pcm) / 2
	if n == 0 {
		return e.smoothed
	}
	var sumLow, sumMid, sumHigh float64
	lpLow := e.lpLow
	lpMid := e.lpMid
	aLow := e.alphaLow
	aMid := e.alphaMid
	for i := 0; i < n; i++ {
		raw := int16(binary.LittleEndian.Uint16(pcm[i*2 : i*2+2]))
		x := float64(raw) / 32768.0
		lpLow += aLow * (x - lpLow)
		lpMid += aMid * (x - lpMid)
		low := lpLow
		mid := lpMid - lpLow
		high := x - lpMid
		sumLow += low * low
		sumMid += mid * mid
		sumHigh += high * high
	}
	e.lpLow = lpLow
	e.lpMid = lpMid

	invN := 1.0 / float64(n)
	rawLow := normalizeRMSLevel(math.Sqrt(sumLow * invN))
	rawMid := normalizeRMSLevel(math.Sqrt(sumMid * invN))
	rawHigh := normalizeRMSLevel(math.Sqrt(sumHigh * invN))

	frameDur := time.Duration(float64(n) / float64(e.sampleRate) * float64(time.Second))
	if frameDur < time.Millisecond {
		frameDur = 16 * time.Millisecond
	}
	if frameDur > seaMaxFrameGap {
		frameDur = seaMaxFrameGap
	}
	e.smoothed.Low = smoothBandValue(e.smoothed.Low, rawLow, frameDur)
	e.smoothed.Mid = smoothBandValue(e.smoothed.Mid, rawMid, frameDur)
	e.smoothed.High = smoothBandValue(e.smoothed.High, rawHigh, frameDur)
	e.hasSample = true
	return e.smoothed
}

func smoothBandValue(cur, target float32, dt time.Duration) float32 {
	target = clampUnit(target)
	tau := seaBandReleaseTau
	if target > cur {
		tau = seaBandAttackTau
	}
	return clampUnit(approach(cur, target, dt, tau))
}

func quantizeBand(v float32) uint64 {
	u := clampUnit(v)
	q := uint64(math.Round(float64(u) * seaBandQuantMax))
	if q > seaBandQuantMax {
		return seaBandQuantMax
	}
	return q
}

func packSeaBandsState(epoch uint32, b SeaBands, valid bool) uint64 {
	var vBit uint64
	if valid {
		vBit = 1 << 30
	}
	payload := vBit |
		(quantizeBand(b.High) << 20) |
		(quantizeBand(b.Mid) << 10) |
		quantizeBand(b.Low)
	return (uint64(epoch) << 32) | payload
}

func unpackSeaBandsState(packed uint64) (epoch uint32, b SeaBands, valid bool) {
	epoch = uint32(packed >> 32)
	valid = (packed & (1 << 30)) != 0
	if !valid {
		return epoch, SeaBands{}, false
	}
	low := float32(packed&seaBandQuantMax) / seaBandQuantMax
	mid := float32((packed>>10)&seaBandQuantMax) / seaBandQuantMax
	high := float32((packed>>20)&seaBandQuantMax) / seaBandQuantMax
	return epoch, SeaBands{Low: low, Mid: mid, High: high}, true
}

// AtomicSeaBands is a thread-safe side-tap that stores the latest 3-band PCM16 acoustic energies
// tagged with capture epoch in a single atomic.Uint64 for lock-free UI reads.
type AtomicSeaBands struct {
	mu        sync.Mutex
	extractor *BandEnergyExtractor
	state     atomic.Uint64
}

// NewAtomicSeaBands creates a zeroed 3-band acoustic side-tap.
func NewAtomicSeaBands() *AtomicSeaBands {
	return &AtomicSeaBands{
		extractor: NewBandEnergyExtractor(seaDefaultSampleRate),
	}
}

// Reset zeroes the filter state and marks the given epoch with no valid band sample yet.
func (a *AtomicSeaBands) Reset(epoch uint64) {
	if a == nil {
		return
	}
	a.mu.Lock()
	if a.extractor != nil {
		a.extractor.Reset()
	}
	a.state.Store(packSeaBandsState(uint32(epoch), SeaBands{}, false))
	a.mu.Unlock()
}

// FeedPCM16 processes one mono PCM16LE frame into smoothed 3-band energies and publishes them atomically.
func (a *AtomicSeaBands) FeedPCM16(epoch uint64, pcm []byte, sampleRate int) SeaBands {
	if a == nil || len(pcm) < 2 {
		return SeaBands{}
	}
	a.mu.Lock()
	if a.extractor == nil {
		a.extractor = NewBandEnergyExtractor(sampleRate)
	}
	bands := a.extractor.FeedPCM16(pcm, sampleRate)
	a.state.Store(packSeaBandsState(uint32(epoch), bands, true))
	a.mu.Unlock()
	return bands
}

// BandsForEpoch returns the latest band energies only when epoch matches and valid PCM bands were observed.
func (a *AtomicSeaBands) BandsForEpoch(activeEpoch uint64) (SeaBands, bool) {
	if a == nil {
		return SeaBands{}, false
	}
	ep, b, valid := unpackSeaBandsState(a.state.Load())
	if !valid || ep != uint32(activeEpoch) {
		return SeaBands{}, false
	}
	return b, true
}

// PostCoalesced dispatches the latest band energies to the owning UI thread without holding audio locks.
func (a *AtomicSeaBands) PostCoalesced(postFn func(func()), expectedEpoch uint64, currentEpochFn func() uint64, bandsSig *ui.Signal[SeaBands], hasSig *ui.Signal[bool]) {
	if a == nil || postFn == nil || bandsSig == nil || hasSig == nil {
		return
	}
	postFn(func() {
		if currentEpochFn != nil {
			cur := currentEpochFn()
			if cur != expectedEpoch {
				if cur == 0 {
					bandsSig.Set(SeaBands{})
					hasSig.Set(false)
				}
				return
			}
		}
		b, valid := a.BandsForEpoch(expectedEpoch)
		if !valid {
			bandsSig.Set(SeaBands{})
			hasSig.Set(false)
			return
		}
		bandsSig.Set(b)
		hasSig.Set(true)
	})
}

// voiceSea holds paint-time easing state. It is only touched from the owning window's paint pass.
type voiceSea struct {
	last       time.Time
	presence   float32 // 0 at rest .. 1 listening or thinking
	rise       float32 // 0 calm depth .. 1 raised by an open microphone
	level      float32 // eased microphone level
	bandLevels [3]float32
	hasBands   bool
	glow       float32 // 0 none .. 1 full thinking light
	fill       ui.Path
}

func clampUnit(v float32) float32 {
	f := float64(v)
	if math.IsNaN(f) || v <= 0 {
		return 0
	}
	if v > 1 {
		return 1
	}
	return v
}

// approach eases cur toward target with a frame-rate independent time constant.
func approach(cur, target float32, dt, tau time.Duration) float32 {
	if tau <= 0 {
		return target
	}
	next := cur + (target-cur)*float32(1-math.Exp(-float64(dt)/float64(tau)))
	if d := next - target; d < 0.004 && d > -0.004 {
		return target
	}
	return next
}

// advance moves the sea to now and reports whether it still needs animation frames.
func (v *voiceSea) advance(now time.Time, mood seaMood, rms float32, reduce bool) bool {
	return v.advanceWithBands(now, mood, rms, SeaBands{}, false, reduce)
}

// advanceWithBands eases scalar RMS and optional 3-band energies (low, mid, high).
// When hasBands is false, voiceSea seamlessly uses the original single-scalar wave algorithm.
func (v *voiceSea) advanceWithBands(now time.Time, mood seaMood, rms float32, bands SeaBands, hasBands bool, reduce bool) bool {
	active := mood != seaIdle
	rms = clampUnit(rms)
	targets := [3]float32{
		clampUnit(bands.Low),
		clampUnit(bands.Mid),
		clampUnit(bands.High),
	}
	useBands := hasBands && mood == seaListening
	if useBands && rms == 0 {
		rms = max(targets[0], max(targets[1], targets[2]))
	}
	glow := float32(0)
	if mood == seaThinking {
		rms, glow = seaThinkLevel, 1
		useBands = false
	}
	target := float32(0)
	if active {
		target = 1
	}
	rise := float32(0)
	if mood == seaListening {
		rise = 1
	}
	if reduce {
		v.last, v.presence, v.rise, v.level, v.glow = now, target, rise, rms, glow
		v.hasBands = useBands
		if useBands {
			v.bandLevels = targets
		} else {
			v.bandLevels = [3]float32{rms, rms, rms}
		}
		return false
	}
	dt := now.Sub(v.last)
	if v.last.IsZero() || dt < 0 {
		dt = 16 * time.Millisecond
	}
	dt = min(dt, seaMaxFrameGap)
	v.last = now
	v.presence = approach(v.presence, target, dt, 110*time.Millisecond)
	v.rise = approach(v.rise, rise, dt, 160*time.Millisecond)
	v.glow = approach(v.glow, glow, dt, 180*time.Millisecond)
	if !active {
		rms = 0
		targets = [3]float32{}
	}
	tau := seaBandReleaseTau // fall slowly
	if rms > v.level {
		tau = seaBandAttackTau // rise with the syllable
	}
	v.level = approach(v.level, rms, dt, tau)
	if useBands {
		if !v.hasBands {
			v.bandLevels = [3]float32{v.level, v.level, v.level}
		}
		v.hasBands = true
		for i := range 3 {
			bTau := seaBandReleaseTau
			if targets[i] > v.bandLevels[i] {
				bTau = seaBandAttackTau
			}
			v.bandLevels[i] = approach(v.bandLevels[i], targets[i], dt, bTau)
		}
	} else if !active {
		for i := range 3 {
			v.bandLevels[i] = approach(v.bandLevels[i], 0, dt, seaBandReleaseTau)
		}
	} else {
		v.hasBands = false
		v.bandLevels = [3]float32{v.level, v.level, v.level}
	}
	if v.presence == 0 && v.rise == 0 {
		v.level, v.glow = 0, 0
		v.bandLevels = [3]float32{}
		v.hasBands = false
		v.last = time.Time{}
		return false
	}
	return true
}

// surfaceY returns the water surface of the layer at x. rise and level are both in [0, 1].
func (l seaLayer) surfaceY(r ui.Rect, x, rise, level float32, t, phaseShift float64) float32 {
	a := 2*math.Pi*float64(x)/l.waveLen + t*l.speed + l.phase + phaseShift
	wave := float32(0.78*math.Sin(a) + 0.22*math.Sin(a*2.3+l.phase))
	depth := l.rest + (l.high-l.rest)*rise*(0.55+0.45*level)
	amp := l.restAmp + (l.liveAmp-l.restAmp)*rise*level
	return r.Y + (depth-amp*wave)*r.H/seaDesignHeight
}

// paintLayer fills one wave across r. The caller clips to the island's rounded shape.
func (v *voiceSea) paintLayer(p *ui.Painter, r ui.Rect, i int, t float64) {
	l := seaLayers[i]
	level := max(v.level, seaQuietLevel)
	phaseShift := 0.0
	if v.hasBands {
		band := v.bandLevels[0]
		if i > 0 {
			band = max(v.bandLevels[1], v.bandLevels[2])
		}
		level = max(band, seaQuietLevel)
		phaseShift = float64(band) * (0.45 + 0.15*float64(i))
	}
	bottom, right := r.Y+r.H, r.X+r.W
	px, py := float32(0), l.surfaceY(r, 0, v.rise, level, t, phaseShift)
	v.fill.Reset().MoveTo(r.X, bottom).LineTo(r.X, py)
	for px < r.W {
		x := min(px+seaStepDIP, r.W)
		y := l.surfaceY(r, x, v.rise, level, t, phaseShift)
		v.fill.QuadTo(r.X+px, py, r.X+(px+x)*0.5, (py+y)*0.5)
		px, py = x, y
	}
	v.fill.LineTo(right, py).LineTo(right, bottom).Close()
	p.FillPath(&v.fill, l.fill.Alpha(l.fillAlpha))
}

// paintGlow runs a light along the island's bottom edge while the assistant thinks or works.
func (v *voiceSea) paintGlow(p *ui.Painter, r ui.Rect, t float64, reduce bool) {
	const barH = 3
	bar := ui.Rect{X: r.X, Y: r.Y + r.H - barH, W: r.W, H: barH}
	if reduce {
		p.Fill(bar, tokSkyFoam.Alpha(0.85*v.glow), 0)
		return
	}
	p.Fill(bar, tokSkyFoam.Alpha(seaGlowAlpha*v.glow), 0)
	half := r.W * 0.26
	mid := r.X - half + (r.W+2*half)*float32(math.Mod(t, seaGlowPeriod)/seaGlowPeriod)
	peak, none := tokSkyFoam.Alpha(0.95*v.glow), tokSkyFoam.Alpha(0)
	p.FillGradient(ui.Rect{X: mid - half, Y: bar.Y, W: half, H: barH}, ui.LinearGradient{From: none, To: peak, Angle: 90}, 0)
	p.FillGradient(ui.Rect{X: mid, Y: bar.Y, W: half, H: barH}, ui.LinearGradient{From: peak, To: none, Angle: 90}, 0)
}

// diveWater configures AttachDiveWater. Mood, RMS, Bands and Orb are read through ui.Watch.
type diveWater struct {
	Radius float32
	Mood   func() seaMood
	RMS    func() float32
	Bands  func() (SeaBands, bool) // optional; without it the waves follow RMS alone
	Orb    func() OrbState
	Reduce func() bool

	// The mascot's square, relative to the element. It may start above it: the mascot is not clipped.
	MascotX, MascotY, MascotSize float32
}

// AttachDiveWater paints the island's sea and its mascot behind el's children: back wave, 小潜, then the
// front wave over the mascot's lower body. The waves follow the real microphone level while listening.
// It never changes layout or window size, so a hold-to-talk press keeps its pointer target in place.
func AttachDiveWater(el ui.Element, w diveWater) ui.Element {
	sea := &voiceSea{}
	art := &xiaoqianArt{}
	// Cache latest reactive values via ui.Watch (which runs compute immediately in its own
	// tracking scope without subscribing the enclosing ui.Dynamic) so Draw() never calls .Get().
	curMood := seaIdle
	if w.Mood != nil {
		ui.Watch(w.Mood, func(next, _ seaMood) {
			curMood = next
			el.Repaint()
		})
	}
	var curRMS float32
	if w.RMS != nil {
		ui.Watch(w.RMS, func(next, _ float32) {
			curRMS = next
			el.Repaint()
		})
	}
	var curBands SeaBands
	curHasBands := false
	if w.Bands != nil {
		type bandSnapshot struct {
			bands SeaBands
			ok    bool
		}
		ui.Watch(func() bandSnapshot {
			b, ok := w.Bands()
			return bandSnapshot{bands: b, ok: ok}
		}, func(next, _ bandSnapshot) {
			curBands = next.bands
			curHasBands = next.ok
			el.Repaint()
		})
	}
	curOrb := OrbIdle
	if w.Orb != nil {
		ui.Watch(w.Orb, func(next, _ OrbState) {
			curOrb = next
			el.Repaint()
		})
	}
	curReduce := false
	if w.Reduce != nil {
		ui.Watch(w.Reduce, func(next, _ bool) {
			curReduce = next
			el.Repaint()
		})
	}
	el.Draw(func(p *ui.Painter, r ui.Rect) {
		if p == nil || r.Empty() {
			return
		}
		reduce := p.ReduceMotion() || curReduce
		now := p.Now()
		moving := sea.advanceWithBands(now, curMood, curRMS, curBands, curHasBands, reduce)
		var t float64
		if !reduce {
			t = math.Mod(float64(now.UnixNano())/1e9, 3600)
		}
		radius := min(w.Radius, r.H*0.5)
		// The rim is drawn in two halves, so the upper one passes behind the mascot and the lower one over
		// the water. The window is flush with the island, so the rim stands in for a drop shadow, which the
		// window edge would cut off square.
		upper, lower := r, r
		upper.H = r.H / 2
		lower.Y, lower.H = r.Y+upper.H, r.H-upper.H
		rim := func(half ui.Rect) { p.Clip(half, 0, func() { p.Border(r, tokSkyRim, 1, radius) }) }

		p.Clip(r, radius, func() { sea.paintLayer(p, r, 0, t) })
		rim(upper)

		lively := !reduce && xiaoqianLively(curOrb)
		draw := func() { art.paint(p, r.X+w.MascotX, r.Y+w.MascotY, w.MascotSize, curOrb, t, lively) }
		if lively {
			p.Transform(ui.Translation(0, w.MascotSize*0.035*xiaoqianBob(curOrb, t)), draw)
		} else {
			draw()
		}

		p.Clip(r, radius, func() {
			sea.paintLayer(p, r, 1, t)
			if sea.glow > 0 {
				sea.paintGlow(p, r, t, reduce)
			}
		})
		rim(lower)
		if reduce {
			return
		}
		// A sleeping mascot lies in still water; otherwise 30fps is smooth enough unless the voice moves it.
		if moving && curMood != seaThinking && (sea.level > seaQuietLevel || curMood == seaIdle) {
			p.AnimationFrameRate(60)
		} else if moving || lively {
			p.AnimationFrameRate(30)
		}
	})
	return el
}

// heardTail keeps the newest words of a growing transcript that fit in maxUnits
// (one unit per ASCII rune, two per wide rune), so the user always sees what was just heard.
func heardTail(text string, maxUnits int) string {
	runes := []rune(strings.Join(strings.Fields(text), " "))
	units := 0
	for i := len(runes) - 1; i >= 0; i-- {
		w := 1
		if runes[i] > 0x7F {
			w = 2
		}
		if units+w > maxUnits {
			tail := string(runes[i+1:])
			if i+1 < len(runes) && runes[i] != ' ' && runes[i] <= 0x7F && runes[i+1] <= 0x7F {
				// Do not start in the middle of a Latin word unless it is the only word.
				if cut := strings.IndexByte(tail, ' '); cut >= 0 {
					tail = tail[cut+1:]
				}
			}
			return "…" + strings.TrimSpace(tail)
		}
		units += w
	}
	return string(runes)
}

// paintShallows fills the foot of a panel with two still swells of the island's water. Nothing
// moves: a settings window should not repaint on its own.
func paintShallows(p *ui.Painter, r ui.Rect) {
	if p == nil || r.Empty() {
		return
	}
	var path ui.Path
	for i, swell := range [2]struct{ top, amp, length, phase float32 }{{10, 5, 150, 0.6}, {22, 3.5, 104, 2.4}} {
		y := func(x float32) float32 {
			return r.Y + swell.top + swell.amp*float32(math.Sin(float64(2*math.Pi*(x-r.X)/swell.length+swell.phase)))
		}
		path.Reset().MoveTo(r.X, r.Y+r.H).LineTo(r.X, y(r.X))
		for x := r.X + 6; x < r.X+r.W; x += 6 {
			path.LineTo(x, y(x))
		}
		p.FillPath(path.LineTo(r.X+r.W, y(r.X+r.W)).LineTo(r.X+r.W, r.Y+r.H).Close(), seaLayers[i].fill)
	}
}
