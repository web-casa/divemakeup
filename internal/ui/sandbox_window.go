package ui

import (
	"strings"
	"sync/atomic"

	"github.com/egoist/mygo"
	s "github.com/egoist/mygo/style"
	"github.com/egoist/mygo/ui"

	"github.com/web-casa/divemakeup/internal/domain"
	"github.com/web-casa/divemakeup/internal/dsl"
	"github.com/web-casa/divemakeup/internal/engine/tutor"
)

// SandboxPreviewState drives the interactive offline visual practice sandbox window so users
// see the mock flyer/mixer/expense workspace AND live vector annotations painted directly on it.
type SandboxPreviewState struct {
	Lang         *ui.Signal[Language]
	Theme        *ui.Signal[ThemeMode]
	ReduceMotion *ui.Signal[bool]
	SandboxID    *ui.Signal[string]
	PassedText   *ui.Signal[string]
	OverlayMgr   *OverlayManager

	OnRerun   func(sandboxID string)
	OnClose   func()
	OnContext func(ctx *ui.Context)
}

// NewSandboxPreviewState constructs reactive state for the offline visual sandbox preview window.
func NewSandboxPreviewState(langSig *ui.Signal[Language], mgr *OverlayManager) *SandboxPreviewState {
	if langSig == nil {
		langSig = ui.NewSignal(LangZH)
	}
	return &SandboxPreviewState{
		Lang:         langSig,
		Theme:        ui.NewSignal(ThemeLight),
		ReduceMotion: ui.NewSignal(false),
		SandboxID:    ui.NewSignal(tutor.SandboxFlyerAnnotateID),
		PassedText:   ui.NewSignal(""),
		OverlayMgr:   mgr,
	}
}

// SandboxWindowOptions configures the protected offline visual sandbox preview window.
func SandboxWindowOptions(state *SandboxPreviewState) mygo.WindowOptions {
	title := copyFor(state.Lang.Get()).OnbSandboxWindowTitle
	return mygo.WindowOptions{
		Title:         title,
		Width:         860,
		Height:        580,
		Hidden:        true,
		DisableResize: false,
		Content:       ui.View(func() { RenderSandboxPreview(state) }),
	}
}

var (
	sandboxShell = s.Of(
		s.Width(s.Fill),
		s.Height(s.Fill),
		s.Padding(s.Pad(20, 24)),
		s.Gap(16),
		s.Background(tokCanvas),
	)
	sandboxHeaderRow = s.Of(
		s.Width(s.Fill),
		s.Gap(14),
		s.Align(s.Center),
	)
	sandboxCanvasStyle = s.Of(
		s.Width(s.Fill),
		s.Grow(1),
		s.Radius(14),
	)
)

// RenderSandboxPreview paints the active sandbox workspace (Flyer / GuideFinder / MockForm)
// and projects live annotations from OverlayManager onto the exact scaled target coordinates.
func RenderSandboxPreview(state *SandboxPreviewState) {
	ctx := ui.Current()
	mode := ThemeLight
	if state.Theme != nil {
		mode = state.Theme.Peek()
	}
	applyGlacierTheme(ctx, mode, false)
	if state.Theme != nil {
		ui.Watch(func() ThemeMode { return state.Theme.Get() }, func(next, _ ThemeMode) {
			applyGlacierTheme(ctx, next, false)
		})
	}
	if state.OnContext != nil {
		state.OnContext(ctx)
	}
	bindReduceMotion(ctx, state.ReduceMotion)

	version := ui.NewSignal(0)
	var closed atomic.Bool
	subscribed := make(map[*OverlayStore]func())
	ensureSubscribed := func(displayID string) {
		if state.OverlayMgr == nil || closed.Load() {
			return
		}
		st, ok := state.OverlayMgr.StoreFor(displayID)
		if !ok || st == nil {
			return
		}
		if _, exists := subscribed[st]; exists {
			return
		}
		var pending atomic.Bool
		u := st.Subscribe(func() {
			if closed.Load() {
				return
			}
			if pending.CompareAndSwap(false, true) {
				ctx.Post(func() {
					pending.Store(false)
					if closed.Load() {
						return
					}
					version.Update(func(v int) int { return v + 1 })
				})
			}
		})
		subscribed[st] = u
	}
	for _, sb := range tutor.AllSandboxes() {
		ensureSubscribed(sb.DisplayID)
	}
	ui.Watch(func() string { return state.SandboxID.Get() }, func(nextID, _ string) {
		if spec, ok := tutor.SandboxByID(nextID); ok {
			ensureSubscribed(spec.DisplayID)
		}
		version.Update(func(v int) int { return v + 1 })
	})
	ui.OnCleanup(func() {
		closed.Store(true)
		for st, u := range subscribed {
			if u != nil {
				u()
			}
			delete(subscribed, st)
		}
	})

	ui.Column().Style(sandboxShell).Children(func() {
		ui.Row().Style(sandboxHeaderRow).Children(func() {
			ui.Dynamic(func() {
				renderSandboxThumb(state.SandboxID.Get())
			})
			ui.Column().Style(s.Gap(4), s.Grow(1)).Children(func() {
				ui.Text(func() string {
					spec, ok := tutor.SandboxByID(state.SandboxID.Get())
					if !ok {
						return copyFor(state.Lang.Get()).OnbSandboxWindowTitle
					}
					return sandboxDisplayTitle(spec, state.Lang.Get())
				}).Style(s.FontSize(22), s.FontWeight(s.Semibold), s.TextColor(tokInkPrimary), s.LetterSpacing(-0.4))
				ui.Text(func() string {
					return copyFor(state.Lang.Get()).OnbSandboxTargetLegend
				}).Style(styleMutedCaption)
			})
			ui.Dynamic(func() {
				if txt := strings.TrimSpace(state.PassedText.Get()); txt != "" {
					renderStatusPill(func() string { return txt }, func() statusTone { return toneOK })
				}
			})
		})

		canvas := ui.Box().Style(sandboxCanvasStyle).Draw(func(p *ui.Painter, r ui.Rect) {
			_ = version.Get()
			spec, ok := tutor.SandboxByID(state.SandboxID.Get())
			if !ok {
				spec = tutor.FlyerSandboxSpec()
			}
			paintSandboxWorkspace(p, r, spec, state.Lang.Get())

			if state.OverlayMgr != nil {
				_, rawItems, _ := state.OverlayMgr.SnapshotDisplay(spec.DisplayID)
				if len(rawItems) > 0 {
					scaled := scaleAnnotationsToRect(rawItems, spec.LogicalSize, r)
					p.Clip(r, 14, func() {
						PaintAnnotations(p, r, scaled, p.ReduceMotion())
					})
				}
			}
		})
		ui.Watch(func() int {
			_ = state.SandboxID.Get()
			return version.Get()
		}, func(_, _ int) {
			canvas.Repaint()
		})

		ui.Row().Style(sandboxHeaderRow).Children(func() {
			ui.Spacer()
			ui.Row().Style(stylePrimaryPillBtn).Label(func() string { return copyFor(state.Lang.Get()).OnbRunSandboxBtn }).OnClick(func() {
				if state.OnRerun != nil {
					state.OnRerun(state.SandboxID.Get())
				}
			}).Children(func() {
				ui.Text(func() string { return copyFor(state.Lang.Get()).OnbRunSandboxBtn }).Style(
					s.FontSize(14), s.FontWeight(s.Semibold), s.TextColor(tokOnPrimary), s.NoWrap(true),
				)
			})
			ui.Row().Style(styleGhostPillBtn).Label(func() string { return copyFor(state.Lang.Get()).Cancel }).OnClick(func() {
				if state.OnClose != nil {
					state.OnClose()
				}
			}).Children(func() {
				ui.Text(func() string { return copyFor(state.Lang.Get()).Cancel }).Style(
					s.FontSize(14), s.FontWeight(s.Medium), s.TextColor(tokInkPrimary), s.NoWrap(true),
				)
			})
		})
	})
}

func paintSandboxWorkspace(p *ui.Painter, r ui.Rect, spec tutor.SandboxSpec, lang Language) {
	if p == nil || r.Empty() || spec.LogicalSize.Width <= 0 || spec.LogicalSize.Height <= 0 {
		return
	}
	// Mock document frame: white sheet and quiet title bar around the sandbox's own drawing.
	p.Shadow(r, 14, 0, 6, 18, -6, s.RGBA(14, 26, 51, 0.10))
	p.Fill(r, s.Hex("#FFFFFF"), 14)
	sheet := newPracticeSheet(p, r, struct{ W, H float64 }{spec.LogicalSize.Width, spec.LogicalSize.Height})
	p.Clip(r, 14, func() {
		head := sandboxHeadline(spec.ID, lang)
		switch spec.ID {
		case tutor.SandboxGuideFinderID:
			paintDeskSheet(sheet, spec, head, lang)
		case tutor.SandboxMockFormID:
			paintExpenseSheet(sheet, spec, head, lang)
		default:
			paintFlyerSheet(sheet, spec, head, lang)
		}
		p.Fill(ui.Rect{X: r.X, Y: r.Y, W: r.W, H: sheetBarHeight}, s.Hex("#F3F6FB"), 0)
		p.Line(r.X, r.Y+sheetBarHeight, r.X+r.W, r.Y+sheetBarHeight, 1, s.Hex("#E1E8F2"))
	})
	p.Border(r, s.Hex("#E1E8F2"), 1, 14)
	for i, dot := range []string{"#F87171", "#FBBF24", "#34D399"} {
		p.Fill(ui.Rect{X: r.X + 16 + float32(i)*16, Y: r.Y + 14, W: 10, H: 10}, s.Hex(dot), 5)
	}

	title := sandboxDisplayTitle(spec, lang)
	if tl := p.ShapeText(title, s.Of(s.FontSize(13), s.FontWeight(s.Semibold)), r.W-120); tl != nil {
		p.Text(tl, r.X+72, r.Y+11, s.Hex("#46566E"))
	}
}

func scaleAnnotationsToRect(cmds []dsl.AnnotationCommand, srcSize domain.Size, dst ui.Rect) []dsl.AnnotationCommand {
	if srcSize.Width <= 0 || srcSize.Height <= 0 || dst.W <= 0 || dst.H <= 0 {
		return cmds
	}
	sx := float64(dst.W) / srcSize.Width
	sy := float64(dst.H) / srcSize.Height
	sMin := sx
	if sy < sMin {
		sMin = sy
	}
	out := make([]dsl.AnnotationCommand, len(cmds))
	for i, cmd := range cmds {
		cp := cloneAnnotation(cmd)
		for j := range cp.Points {
			cp.Points[j].X *= sx
			cp.Points[j].Y *= sy
		}
		if cp.Radius > 0 {
			cp.Radius *= sMin
		}
		out[i] = cp
	}
	return out
}

// sandboxDisplayTitle returns the localized sandbox title without any redundant
// "(Offline Sandbox)" suffix across all 8 languages.
func sandboxDisplayTitle(spec tutor.SandboxSpec, lang Language) string {
	if t := localizedSandboxTitle(spec.ID, lang); t != "" {
		return t
	}
	t := spec.TitleEN
	for _, suffix := range []string{"（离线沙盒）", " (Offline Sandbox)"} {
		t = strings.TrimSuffix(t, suffix)
	}
	return strings.TrimSpace(t)
}

// sandboxHeadline is the decorative document heading painted in each practice sheet (preview only).
func sandboxHeadline(id string, lang Language) string {
	return localizedSandboxHeadline(id, lang)
}
