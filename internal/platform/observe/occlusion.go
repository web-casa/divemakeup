package observe

import (
	"math"

	"github.com/web-casa/divemakeup/internal/domain"
)

const (
	// maxOcclusionFragments caps the per-window working fragment list during rectangle
	// subtraction so pathological window stacks stay bounded and fail closed.
	maxOcclusionFragments = 64
	// minOccluderExtent is the minimum width and height required after applying cornerInset
	// for a normal-layer foreground window to act as an occluder.
	minOccluderExtent = 4.0
)

// ZWindowLayer describes one on-screen window in front-to-back compositor Z-order.
type ZWindowLayer struct {
	WindowID    uint64
	PID         int
	Layer       int64
	Bounds      domain.Rect
	IsOwn       bool
	IsSensitive bool
}

// ComputeVisibleSensitiveRegions walks zOrderedFrontToBack from front (index 0) to back,
// returning logical-coordinate mask rectangles covering only the unoccluded portions of
// sensitive windows that were not excluded directly by ScreenCaptureKit.
//
// Only normal-layer (Layer == 0), non-own, non-sensitive windows contribute occluders,
// and each occluder is inset inward by cornerInset on all four edges so rounded macOS
// window corners and thin borders never expose background sensitive pixels.
func ComputeVisibleSensitiveRegions(
	zOrderedFrontToBack []ZWindowLayer,
	sckExcludedSensitiveIDs map[uint64]struct{},
	cornerInset float64,
) []domain.Rect {
	inset := cornerInset
	if math.IsNaN(inset) || math.IsInf(inset, 0) || inset < 0 {
		inset = 0
	}

	var occluders []domain.Rect
	var out []domain.Rect

	for _, w := range zOrderedFrontToBack {
		if !w.Bounds.Valid() {
			continue
		}
		if w.IsSensitive {
			if w.IsOwn {
				continue
			}
			if w.WindowID > 0 {
				if _, excluded := sckExcludedSensitiveIDs[w.WindowID]; excluded {
					continue
				}
			}
			fragments := SubtractOccludingRects([]domain.Rect{w.Bounds}, occluders)
			for _, f := range fragments {
				if f.Valid() && f.Width > 0 && f.Height > 0 {
					out = append(out, f)
				}
			}
			continue
		}
		if w.Layer == 0 && !w.IsOwn {
			insetRect := domain.Rect{
				X:      w.Bounds.X + inset,
				Y:      w.Bounds.Y + inset,
				Width:  w.Bounds.Width - 2*inset,
				Height: w.Bounds.Height - 2*inset,
			}
			if insetRect.Valid() && insetRect.Width > minOccluderExtent && insetRect.Height > minOccluderExtent {
				occluders = append(occluders, insetRect)
			}
		}
	}

	return out
}

// SubtractOccludingRects removes occluders from subject by splitting overlapping rectangles
// into up to 4 non-overlapping top/bottom/left/right strips. If splitting would push the
// working fragment list beyond maxOcclusionFragments (64), splitting stops and the unsplit
// remaining fragments are retained fail-closed.
func SubtractOccludingRects(subject []domain.Rect, occluders []domain.Rect) []domain.Rect {
	working := make([]domain.Rect, 0, len(subject))
	for _, r := range subject {
		if r.Valid() && r.Width > 0 && r.Height > 0 {
			working = append(working, r)
		}
	}
	if len(working) == 0 || len(occluders) == 0 {
		return working
	}

	for _, occ := range occluders {
		if !occ.Valid() || occ.Width <= 0 || occ.Height <= 0 {
			continue
		}
		if len(working) == 0 {
			return nil
		}
		next := make([]domain.Rect, 0, min(len(working)+3, maxOcclusionFragments))
		capHit := false
		for i, s := range working {
			strips, overlapped := subtractSingleRect(s, occ)
			if !overlapped {
				if len(next) >= maxOcclusionFragments {
					next = append(next, working[i:]...)
					capHit = true
					break
				}
				next = append(next, s)
				continue
			}
			remaining := len(working) - i - 1
			if len(next)+len(strips)+remaining > maxOcclusionFragments {
				next = append(next, working[i:]...)
				capHit = true
				break
			}
			next = append(next, strips...)
		}
		working = next
		if capHit {
			break
		}
	}

	return working
}

func subtractSingleRect(s, o domain.Rect) (strips []domain.Rect, overlapped bool) {
	sx0, sy0, sx1, sy1 := s.X, s.Y, s.X+s.Width, s.Y+s.Height
	ox0, oy0, ox1, oy1 := o.X, o.Y, o.X+o.Width, o.Y+o.Height
	if ox1 <= sx0 || ox0 >= sx1 || oy1 <= sy0 || oy0 >= sy1 {
		return nil, false
	}

	ix0 := max(sx0, ox0)
	iy0 := max(sy0, oy0)
	ix1 := min(sx1, ox1)
	iy1 := min(sy1, oy1)

	add := func(x0, y0, x1, y1 float64) {
		if x1 <= x0 || y1 <= y0 {
			return
		}
		r := domain.Rect{X: x0, Y: y0, Width: x1 - x0, Height: y1 - y0}
		if r.Valid() && r.Width > 0 && r.Height > 0 {
			strips = append(strips, r)
		}
	}

	// Non-overlapping partition of s \ (s ∩ o): top, bottom, left, right strips.
	add(sx0, sy0, sx1, iy0)
	add(sx0, iy1, sx1, sy1)
	add(sx0, iy0, ix0, iy1)
	add(ix1, iy0, sx1, iy1)
	return strips, true
}
