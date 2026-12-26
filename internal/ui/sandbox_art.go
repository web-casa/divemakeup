package ui

import (
	"math"
	"strings"

	s "github.com/egoist/mygo/style"
	"github.com/egoist/mygo/ui"

	"github.com/web-casa/divemakeup/internal/engine/tutor"
)

// The three practice sheets are original vector drawings (Apache-2.0): a coffee workshop poster, a
// podcast desk and a travel expense form. They are laid out on the sandbox's 1280×720 logical canvas,
// so graded targets sit exactly where the annotations land. A sheet is a document, not app chrome, so
// it keeps the same colors in both themes.

// sheetBarHeight is the DIP height of the window bar painted over the top of every sheet.
const sheetBarHeight = 38

// practiceSheet maps the logical canvas onto the preview rect. Positions scale per axis like the
// annotations do; k scales round shapes and type so they never stretch.
type practiceSheet struct {
	p         *ui.Painter
	r         ui.Rect
	sx, sy, k float32
	path      ui.Path
}

func newPracticeSheet(p *ui.Painter, r ui.Rect, size struct{ W, H float64 }) *practiceSheet {
	c := &practiceSheet{p: p, r: r, sx: r.W / float32(size.W), sy: r.H / float32(size.H)}
	c.k = min(c.sx, c.sy)
	return c
}

func (c *practiceSheet) x(v float32) float32 { return c.r.X + v*c.sx }
func (c *practiceSheet) y(v float32) float32 { return c.r.Y + v*c.sy }

func (c *practiceSheet) rect(x, y, w, h float32) ui.Rect {
	return ui.Rect{X: c.x(x), Y: c.y(y), W: w * c.sx, H: h * c.sy}
}

func (c *practiceSheet) fill(x, y, w, h float32, col s.Color, radius float32) {
	c.p.Fill(c.rect(x, y, w, h), col, radius*c.k)
}

// disc fills a circle of logical radius r centered at (cx, cy).
func (c *practiceSheet) disc(cx, cy, r float32, col s.Color) {
	c.p.FillPath(c.path.Reset().Circle(c.x(cx), c.y(cy), r*c.k), col)
}

// oval fills an ellipse with logical radii (rx, ry).
func (c *practiceSheet) oval(cx, cy, rx, ry float32, col s.Color) {
	const h = 0.5523
	x, y, a, b := c.x(cx), c.y(cy), rx*c.sx, ry*c.sy
	c.p.FillPath(c.path.Reset().MoveTo(x+a, y).
		CubeTo(x+a, y+b*h, x+a*h, y+b, x, y+b).
		CubeTo(x-a*h, y+b, x-a, y+b*h, x-a, y).
		CubeTo(x-a, y-b*h, x-a*h, y-b, x, y-b).
		CubeTo(x+a*h, y-b, x+a, y-b*h, x+a, y).Close(), col)
}

// poly fills the closed polygon through the logical points (x0, y0, x1, y1, …).
func (c *practiceSheet) poly(col s.Color, pts ...float32) {
	path := c.path.Reset().MoveTo(c.x(pts[0]), c.y(pts[1]))
	for i := 2; i+1 < len(pts); i += 2 {
		path.LineTo(c.x(pts[i]), c.y(pts[i+1]))
	}
	c.p.FillPath(path.Close(), col)
}

func (c *practiceSheet) stroke(width float32, col s.Color, x0, y0, x1, y1 float32) {
	c.p.StrokePath(c.path.Reset().MoveTo(c.x(x0), c.y(y0)).LineTo(c.x(x1), c.y(y1)), max(width*c.k, 1), col)
}

func (c *practiceSheet) curve(width float32, col s.Color, x0, y0, cx, cy, x1, y1 float32) {
	c.p.StrokePath(c.path.Reset().MoveTo(c.x(x0), c.y(y0)).QuadTo(c.x(cx), c.y(cy), c.x(x1), c.y(y1)), max(width*c.k, 1), col)
}

// shape lays out one line at the given DIP size, shrinking it until it fits maxW DIPs.
func (c *practiceSheet) shape(text string, size float32, weight s.Weight, maxW float32) *ui.TextLayout {
	if text == "" || maxW <= 0 {
		return nil
	}
	lay := c.p.ShapeText(text, s.Of(s.FontSize(size), s.FontWeight(weight)), 10000)
	if lay != nil && lay.Width > maxW {
		lay = c.p.ShapeText(text, s.Of(s.FontSize(size*maxW/lay.Width), s.FontWeight(weight)), 10000)
	}
	return lay
}

// headline draws the sheet's title. The window bar has a fixed height while the sheet scales, so a
// small window pushes the title down instead of letting the bar cover it. It returns the DIP box.
func (c *practiceSheet) headline(text string, x, y, size float32, col s.Color, maxW float32) ui.Rect {
	lay := c.shape(text, max(size*c.k, 9), s.Bold, maxW*c.sx)
	if lay == nil {
		return ui.Rect{}
	}
	box := ui.Rect{X: c.x(x), Y: max(c.y(y), c.r.Y+sheetBarHeight+1), W: lay.Width, H: lay.Height}
	c.p.Text(lay, box.X, box.Y, col)
	return box
}

// mascot draws 小潜 with its square's top-left at logical (x, y).
func (c *practiceSheet) mascot(x, y, size float32, st OrbState) {
	art := xiaoqianArt{}
	art.paint(c.p, c.x(x), c.y(y), size*c.k, st, 0, false)
}

// paintSheet draws the practice sheet that belongs to spec.
func paintSheet(c *practiceSheet, spec tutor.SandboxSpec, lang Language) {
	head := sandboxHeadline(spec.ID, lang)
	switch spec.ID {
	case tutor.SandboxGuideFinderID:
		paintDeskSheet(c, spec, head, lang)
	case tutor.SandboxMockFormID:
		paintExpenseSheet(c, spec, head, lang)
	default:
		paintFlyerSheet(c, spec, head, lang)
	}
}

// A miniature is painted at this size and then scaled down, so its type lays out as in the window.
const thumbSheetW, thumbSheetH = 640, 360

// renderSheetThumb draws a practice sheet in miniature.
func renderSheetThumb(spec tutor.SandboxSpec, lang Language) {
	ui.Box().AccessHidden(true).Style(s.Width(112), s.Height(63), s.NoShrink(true)).Draw(func(p *ui.Painter, r ui.Rect) {
		if p == nil || r.Empty() || spec.LogicalSize.Width <= 0 || spec.LogicalSize.Height <= 0 {
			return
		}
		p.Clip(r, 8, func() {
			p.Transform(ui.Matrix{A: r.W / thumbSheetW, D: r.H / thumbSheetH, X: r.X, Y: r.Y}, func() {
				sheet := ui.Rect{W: thumbSheetW, H: thumbSheetH}
				p.Fill(sheet, posterWhite, 0)
				paintSheet(newPracticeSheet(p, sheet, struct{ W, H float64 }{spec.LogicalSize.Width, spec.LogicalSize.Height}), spec, lang)
			})
		})
		p.Border(r, tokBorder, 1, 8)
	})
}

// sheetFieldValue is the part of a target's poster text that belongs in the field: what follows
// "NAME: ", or the last word of a desk control label.
func sheetFieldValue(posterText string) string {
	if _, v, ok := strings.Cut(posterText, ": "); ok {
		return v
	}
	if f := strings.Fields(posterText); len(f) > 0 {
		return f[len(f)-1]
	}
	return ""
}

// field draws one graded target as a captioned value inside its exact logical rect. textX is the
// DIP indent left free for a glyph or knob.
func (c *practiceSheet) field(tr ui.Rect, textX float32, caption, value string, capCol, valCol s.Color) {
	maxW := tr.W - textX - 8
	capLay := c.shape(caption, 10, s.Medium, maxW)
	valLay := c.shape(value, 13.5, s.Semibold, maxW)
	if capLay == nil || valLay == nil {
		return
	}
	top := tr.Y + (tr.H-capLay.Height-valLay.Height)/2
	c.p.Text(capLay, tr.X+textX, top, capCol)
	c.p.Text(valLay, tr.X+textX, top+capLay.Height, valCol)
}

// fieldFlankingRing lays out the middle target around a centered badge/knob so the spotlight
// ring frames the center concentrically while caption (left) and value (right) stay clear of it.
func (c *practiceSheet) fieldFlankingRing(tr ui.Rect, caption, value string, capCol, valCol s.Color, drawCenter func(cx, cy, r float32)) {
	cx, cy := tr.X+tr.W/2, tr.Y+tr.H/2
	badgeR := min(tr.H*0.24, 13)
	if drawCenter != nil {
		drawCenter(cx, cy, badgeR)
	}
	clear := max(tr.H*0.58, badgeR+18)
	leftW := max(cx-clear-tr.X-8, 0)
	rightW := max(tr.X+tr.W-8-(cx+clear), 0)
	if capLay := c.shape(caption, 9.5, s.Medium, leftW); capLay != nil {
		c.p.Text(capLay, tr.X+8, cy-capLay.Height/2, capCol)
	}
	if valLay := c.shape(value, 11, s.Semibold, rightW); valLay != nil {
		c.p.Text(valLay, tr.X+tr.W-8-valLay.Width, cy-valLay.Height/2, valCol)
	}
}

// targetRect is a graded target on the preview, in DIPs.
func (c *practiceSheet) targetRect(t tutor.SandboxTarget) ui.Rect {
	return c.rect(float32(t.LogicalRect.X), float32(t.LogicalRect.Y), float32(t.LogicalRect.Width), float32(t.LogicalRect.Height))
}

var (
	posterPaper  = s.Hex("#FFF9F0")
	posterCoffee = s.Hex("#3B2416")
	posterBrown  = s.Hex("#8A5A3B")
	posterCream  = s.Hex("#F6E7CF")
	posterAccent = s.Hex("#E8894A")
	posterRule   = s.Hex("#EDDCC6")
	posterWhite  = s.Hex("#FFFFFF")
)

// paintFlyerSheet is the coffee workshop poster: 小潜 brewing pour-over beside the event details.
func paintFlyerSheet(c *practiceSheet, spec tutor.SandboxSpec, headline string, lang Language) {
	c.fill(0, 0, 1280, 720, posterPaper, 0)
	// Headlines end above y=118, clear of the guidance label over the first target.
	title := c.headline(headline, 110, 70, 36, posterCoffee, 660)
	c.p.Fill(ui.Rect{X: c.x(88), Y: title.Y + 3, W: 9 * c.sx, H: max(title.H-6, 0)}, posterAccent, 4*c.k)

	// Body copy, suggested rather than written so it needs no translation.
	for i, w := range []float32{430, 380, 300} {
		c.fill(110, 312+float32(i)*34, w, 10, posterRule, 5)
	}

	// Still life, top right.
	c.disc(1040, 188, 122, posterCream)
	c.oval(1040, 296, 190, 9, posterRule)
	// Pour-over: the cone dripper on a glass server with a handle, coffee dripping through.
	coffee := s.Hex("#7A4A2A")
	c.curve(9, posterBrown, 948, 228, 992, 250, 954, 274)
	c.poly(posterWhite, 876, 204, 932, 204, 960, 292, 848, 292)
	c.poly(coffee, 863, 246, 945, 246, 960, 292, 848, 292)
	c.stroke(4, posterBrown, 876, 204, 848, 292)
	c.stroke(4, posterBrown, 932, 204, 960, 292)
	c.stroke(4, posterBrown, 846, 292, 962, 292)
	c.fill(859, 194, 90, 12, posterBrown, 6)
	c.poly(posterAccent, 846, 130, 962, 130, 930, 194, 878, 194)
	c.fill(834, 120, 140, 13, posterBrown, 6)
	c.stroke(4, s.RGBA(255, 255, 255, 0.7), 866, 142, 886, 182)
	c.disc(904, 219, 4.5, coffee)
	c.disc(904, 234, 3.5, coffee)
	c.mascot(972, 128, 176, OrbIdle)

	// Cup, saucer and steam.
	c.oval(1180, 289, 46, 8, posterWhite)
	c.curve(7, posterBrown, 1196, 246, 1226, 252, 1194, 270)
	c.poly(posterWhite, 1150, 238, 1202, 238, 1194, 284, 1158, 284)
	c.oval(1176, 239, 26, 6, s.Hex("#7A4A2A"))
	for _, x := range []float32{1164, 1188} {
		c.curve(4, posterBrown, x, 226, x-13, 214, x, 204)
		c.curve(4, posterBrown, x, 204, x+13, 194, x, 182)
	}
	// Coffee beans, bottom right.
	for _, b := range [][3]float32{{1066, 604, 26}, {1124, 640, 32}, {1178, 594, 22}, {1004, 648, 18}} {
		c.oval(b[0], b[1], b[2]*0.78, b[2], s.Hex("#7A4A2A"))
		c.curve(3.5, posterCream, b[0]-3, b[1]-b[2]*0.7, b[0]+9, b[1], b[0]-3, b[1]+b[2]*0.7)
	}

	for i, tgt := range spec.Targets {
		tr := c.targetRect(tgt)
		c.p.Fill(tr, posterWhite, 10)
		c.p.Border(tr, posterRule, 1.5, 10)
		caption := localizedSandboxTargetLabel(tgt.ID, i, lang)
		value := sheetFieldValue(tgt.PosterText)
		if i == 1 {
			c.fieldFlankingRing(tr, caption, value, posterBrown, posterCoffee, func(cx, cy, r float32) {
				c.p.Fill(ui.Rect{X: cx - r, Y: cy - r, W: r * 2, H: r * 2}, posterCream, r)
				paintPosterGlyph(c, tgt.ID, cx, cy, r)
			})
			continue
		}
		badge := min(tr.H-12, 26)
		bx, by := tr.X+8, tr.Y+(tr.H-badge)/2
		c.p.Fill(ui.Rect{X: bx, Y: by, W: badge, H: badge}, posterCream, badge/2)
		paintPosterGlyph(c, tgt.ID, bx+badge/2, by+badge/2, badge/2)
		c.field(tr, badge+16, caption, value, posterBrown, posterCoffee)
	}
}

// paintPosterGlyph draws the calendar, clock or link mark inside a badge of DIP radius r at (cx, cy).
func paintPosterGlyph(c *practiceSheet, targetID string, cx, cy, r float32) {
	line := func(x0, y0, x1, y1 float32) {
		c.p.Line(cx+x0*r, cy+y0*r, cx+x1*r, cy+y1*r, 1.5, posterAccent)
	}
	switch targetID {
	case "issue-date":
		c.p.Border(ui.Rect{X: cx - r*0.5, Y: cy - r*0.4, W: r, H: r * 0.9}, posterAccent, 1.5, 2)
		line(-0.5, -0.1, 0.5, -0.1)
		line(-0.22, -0.56, -0.22, -0.28)
		line(0.22, -0.56, 0.22, -0.28)
	case "issue-time":
		c.p.Border(ui.Rect{X: cx - r*0.55, Y: cy - r*0.55, W: r * 1.1, H: r * 1.1}, posterAccent, 1.5, r*0.55)
		line(0, -0.3, 0, 0)
		line(0, 0, 0.25, 0.14)
	default:
		c.p.Border(ui.Rect{X: cx - r*0.62, Y: cy - r*0.24, W: r * 0.72, H: r * 0.48}, posterAccent, 1.5, r*0.24)
		c.p.Border(ui.Rect{X: cx - r*0.1, Y: cy - r*0.24, W: r * 0.72, H: r * 0.48}, posterAccent, 1.5, r*0.24)
	}
}

var (
	deskPanel  = s.Hex("#1E2A3B")
	deskWell   = s.Hex("#141E2D")
	deskModule = s.Hex("#2C3B54")
	deskEdge   = s.Hex("#4A5C7A")
	deskCap    = s.Hex("#C9D4E5")
	deskDim    = s.Hex("#9FB3D1")
	deskGreen  = s.Hex("#34D399")
	deskAmber  = s.Hex("#FBBF24")
	deskBlue   = s.Hex("#2F75E6")
)

// paintDeskSheet is the podcast desk: meters, faders and a waveform around the three controls to find.
func paintDeskSheet(c *practiceSheet, spec tutor.SandboxSpec, headline string, lang Language) {
	c.headline(headline, 110, 68, 32, s.Hex("#0E1A33"), 980)
	c.fill(80, 140, 1120, 540, deskPanel, 22)

	// Level meters.
	c.fill(430, 162, 390, 112, deskWell, 10)
	for i := range 18 {
		lit := 3 + int(5.5+4.5*math.Sin(float64(i)*0.9))%9
		for j := range lit {
			col := deskGreen
			if j >= 7 {
				col = deskAmber
			}
			c.fill(444+float32(i)*20.5, 260-float32(j)*9, 13, 6, col, 2)
		}
	}

	// Trim knobs.
	for i, turn := range []float64{-0.9, 0.3, 1.1, -0.2} {
		x := 150 + float32(i)*84
		c.disc(x, 328, 30, deskModule)
		c.disc(x, 328, 21, deskCap)
		c.stroke(5, deskPanel, x, 328, x+19*float32(math.Sin(turn)), 328-19*float32(math.Cos(turn)))
	}

	// Faders.
	for i, level := range []float32{0.62, 0.36, 0.74, 0.48, 0.58, 0.28} {
		x := 140 + float32(i)*112
		c.fill(x+14, 410, 8, 236, deskWell, 4)
		y := 410 + (1-level)*200
		c.fill(x-6, y, 48, 30, deskCap, 6)
		c.stroke(4, deskBlue, x, y+15, x+36, y+15)
	}

	// Recorded waveform (kept well above ctrl-export-wav callout pill).
	c.fill(860, 342, 310, 86, deskWell, 10)
	for i := range 36 {
		t := float64(i)
		h := 8 + 56*float32(math.Abs(math.Sin(t*0.53)*math.Sin(t*0.17+0.8)))
		c.fill(876+float32(i)*7.8, 385-h/2, 4.5, h, s.Hex("#38BDF8"), 2)
	}

	// 小潜 on air, in headphones, with the mic.
	c.fill(884, 290, 16, 40, deskDim, 4)
	c.fill(866, 328, 52, 9, deskDim, 4)
	c.disc(892, 260, 25, deskCap)
	c.fill(869, 270, 46, 30, deskCap, 12)
	for _, dy := range []float32{-10, 2, 14} {
		c.stroke(3, deskEdge, 871, 262+dy, 913, 262+dy)
	}
	c.mascot(960, 172, 160, OrbSpeaking)
	c.curve(13, deskCap, 976, 236, 970, 132, 1036, 150)
	c.curve(13, deskCap, 1036, 150, 1110, 140, 1102, 236)
	c.fill(962, 222, 30, 56, deskAmber, 13)
	c.fill(1090, 222, 30, 56, deskAmber, 13)

	for i, tgt := range spec.Targets {
		tr := c.targetRect(tgt)
		caption := localizedSandboxTargetLabel(tgt.ID, i, lang)
		value := sheetFieldValue(tgt.PosterText)
		if tgt.ID == "ctrl-export-wav" {
			c.p.Fill(tr, deskBlue, 10)
			c.field(tr, 14, caption, value, s.Hex("#DCEBFF"), posterWhite)
			continue
		}
		c.p.Fill(tr, deskModule, 10)
		c.p.Border(tr, deskEdge, 1.5, 10)
		if i == 1 {
			c.fieldFlankingRing(tr, caption, value, deskDim, posterWhite, func(cx, cy, r float32) {
				c.p.Fill(ui.Rect{X: cx - r, Y: cy - r, W: r * 2, H: r * 2}, deskCap, r)
				c.p.Line(cx, cy, cx+r*0.56, cy-r*0.56, 2.5, deskPanel)
			})
			continue
		}
		d := min(tr.H-12, 28)
		cx, cy := tr.X+8+d/2, tr.Y+tr.H/2
		c.p.Fill(ui.Rect{X: cx - d/2, Y: cy - d/2, W: d, H: d}, deskCap, d/2)
		c.p.Line(cx, cy, cx+d*0.28, cy-d*0.28, 2.5, deskPanel)
		c.field(tr, d+16, caption, value, deskDim, posterWhite)
	}
}

var (
	formInk   = s.Hex("#0E1A33")
	formEdge  = s.Hex("#BFD3F6")
	formRule  = s.Hex("#E1E8F2")
	formBar   = s.Hex("#D5DEEC")
	formLabel = s.Hex("#5A6B86")
)

// paintExpenseSheet is the travel expense form, with 小潜 back from the trip.
func paintExpenseSheet(c *practiceSheet, spec tutor.SandboxSpec, headline string, lang Language) {
	c.headline(headline, 110, 70, 40, formInk, 660)
	c.stroke(3, formRule, 110, 132, 780, 132)

	// Fields that are fine as they are.
	blank := func(x, y, w, h float32) {
		tr := c.rect(x, y, w, h)
		c.p.Fill(tr, s.Hex("#F8FAFD"), 8)
		c.p.Border(tr, formRule, 1.5, 8)
		c.fill(x+18, y+16, w*0.26, 8, formBar, 4)
		c.fill(x+18, y+h-26, w*0.58, 11, formBar, 5)
	}
	blank(488, 200, 290, 68)
	blank(180, 350, 450, 68)
	blank(590, 520, 220, 70)

	// Line items.
	c.fill(180, 438, 760, 26, s.Hex("#F1F5FB"), 6)
	for i := range 3 {
		y := 446 + float32(i)*24
		if i > 0 {
			c.fill(198, y, 230-float32(i)*34, 8, formBar, 4)
			c.fill(560, y, 120, 8, formBar, 4)
			c.fill(820, y, 90, 8, formBar, 4)
		}
		c.stroke(1.5, formRule, 180, y+18, 940, y+18)
	}
	// Signature line.
	c.stroke(2, formBar, 930, 582, 1180, 582)
	c.curve(3, formLabel, 960, 570, 985, 535, 1006, 566)
	c.curve(3, formLabel, 1006, 566, 1024, 590, 1070, 552)

	// Luggage, boarding pass and 小潜, top right.
	c.oval(1040, 296, 184, 9, formRule)
	handle := s.Hex("#8A9BB5")
	c.stroke(8, handle, 1124, 92, 1124, 140)
	c.stroke(8, handle, 1180, 92, 1180, 140)
	c.fill(1116, 86, 72, 12, handle, 6)
	c.fill(1096, 136, 112, 148, s.Hex("#C8D4E6"), 18)
	for _, x := range []float32{1122, 1152, 1182} {
		c.stroke(6, s.Hex("#AFBED6"), x, 154, x, 266)
	}
	c.disc(1116, 288, 10, s.Hex("#46566E"))
	c.disc(1188, 288, 10, s.Hex("#46566E"))
	c.mascot(944, 130, 170, OrbDone)
	c.fill(866, 232, 118, 58, s.Hex("#FFF4DC"), 8)
	c.stroke(2, s.Hex("#E3C993"), 948, 238, 948, 284)
	c.poly(deskBlue, 884, 262, 908, 258, 918, 242, 926, 242, 920, 258, 936, 256, 940, 248, 944, 248, 942, 261, 944, 274, 940, 274, 936, 266, 920, 264, 926, 280, 918, 280, 908, 264, 884, 262)
	c.fill(958, 244, 16, 6, s.Hex("#E3C993"), 3)
	c.fill(958, 258, 16, 6, s.Hex("#E3C993"), 3)

	for i, tgt := range spec.Targets {
		tr := c.targetRect(tgt)
		c.p.Fill(tr, posterWhite, 8)
		c.p.Border(tr, formEdge, 1.5, 8)
		caption := localizedSandboxTargetLabel(tgt.ID, i, lang)
		value := sheetFieldValue(tgt.PosterText)
		if i == 1 {
			c.fieldFlankingRing(tr, caption, value, formLabel, formInk, func(cx, cy, r float32) {
				c.p.Fill(ui.Rect{X: cx - r, Y: cy - r, W: r * 2, H: r * 2}, s.Hex("#FEE4E2"), r)
				c.p.Line(cx, cy-r*0.42, cx, cy+r*0.14, 2, s.Hex("#B42318"))
				c.p.Fill(ui.Rect{X: cx - 1.5, Y: cy + r*0.36, W: 3, H: 3}, s.Hex("#B42318"), 1.5)
			})
			continue
		}
		indent := float32(12)
		if tgt.ID == "form-receipt" {
			// The missing attachment: an empty dashed drop slot.
			slot := ui.Rect{X: tr.X + 8, Y: tr.Y + 6, W: tr.H - 12, H: tr.H - 12}
			c.p.StrokeDashed(slot, formEdge, 5, 1.5)
			mx, my := slot.X+slot.W/2, slot.Y+slot.H/2
			c.p.Line(mx-5, my, mx+5, my, 1.5, formLabel)
			c.p.Line(mx, my-5, mx, my+5, 1.5, formLabel)
			indent = slot.W + 18
		}
		c.field(tr, indent, caption, value, formLabel, formInk)
	}
}
