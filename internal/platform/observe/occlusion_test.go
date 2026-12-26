package observe

import (
	"testing"

	"github.com/web-casa/divemakeup/internal/domain"
)

func anyRectOverlaps(rects []domain.Rect, target domain.Rect) bool {
	tx0, ty0, tx1, ty1 := target.X, target.Y, target.X+target.Width, target.Y+target.Height
	for _, r := range rects {
		rx0, ry0, rx1, ry1 := r.X, r.Y, r.X+r.Width, r.Y+r.Height
		if rx0 < tx1 && tx0 < rx1 && ry0 < ty1 && ty0 < ry1 {
			return true
		}
	}
	return false
}

func pointCovered(rects []domain.Rect, p domain.Point) bool {
	for _, r := range rects {
		if r.Contains(p) {
			return true
		}
	}
	return false
}

func TestComputeVisibleSensitiveRegions_BackgroundWarpBehindCalculator(t *testing.T) {
	calc := ZWindowLayer{
		WindowID: 10,
		PID:      100,
		Layer:    0,
		Bounds:   domain.Rect{X: 400, Y: 200, Width: 320, Height: 460},
	}
	warp := ZWindowLayer{
		WindowID:    42,
		PID:         200,
		Layer:       0,
		Bounds:      domain.Rect{X: 0, Y: 25, Width: 1440, Height: 875},
		IsSensitive: true,
	}

	t.Run("sck_excluded_returns_zero_masks", func(t *testing.T) {
		got := ComputeVisibleSensitiveRegions(
			[]ZWindowLayer{calc, warp},
			map[uint64]struct{}{42: {}},
			14.0,
		)
		if len(got) != 0 {
			t.Fatalf("expected 0 mask rects when SCK excluded window 42, got %v", got)
		}
	})

	t.Run("fallback_subtracts_inset_calculator_interior", func(t *testing.T) {
		got := ComputeVisibleSensitiveRegions(
			[]ZWindowLayer{calc, warp},
			nil,
			14.0,
		)
		if len(got) == 0 {
			t.Fatal("expected non-empty fallback mask rects")
		}
		calcInterior := domain.Rect{X: 414, Y: 214, Width: 292, Height: 432}
		if anyRectOverlaps(got, calcInterior) {
			t.Fatalf("fallback masks %v must not overlap Calculator interior %+v", got, calcInterior)
		}
		for _, pt := range []domain.Point{
			{X: 50, Y: 50},
			{X: 405, Y: 205}, // rounded corner region inside 14pt inset
			{X: 900, Y: 500},
		} {
			if !pointCovered(got, pt) {
				t.Fatalf("expected sensitive point %+v to be covered by masks %v", pt, got)
			}
		}
	})
}

func TestComputeVisibleSensitiveRegions_ForegroundSensitiveWarp(t *testing.T) {
	warp := ZWindowLayer{
		WindowID:    42,
		PID:         200,
		Layer:       0,
		Bounds:      domain.Rect{X: 0, Y: 25, Width: 1440, Height: 875},
		IsSensitive: true,
	}
	calc := ZWindowLayer{
		WindowID: 10,
		PID:      100,
		Layer:    0,
		Bounds:   domain.Rect{X: 400, Y: 200, Width: 320, Height: 460},
	}

	got := ComputeVisibleSensitiveRegions([]ZWindowLayer{warp, calc}, nil, 14.0)
	if len(got) != 1 || got[0] != warp.Bounds {
		t.Fatalf("expected full sensitive Warp rect %+v, got %v", warp.Bounds, got)
	}
}

func TestComputeVisibleSensitiveRegions_FloatingLayerDoesNotUnmask(t *testing.T) {
	floating := ZWindowLayer{
		WindowID: 99,
		PID:      300,
		Layer:    25,
		Bounds:   domain.Rect{X: 400, Y: 200, Width: 320, Height: 460},
	}
	warp := ZWindowLayer{
		WindowID:    42,
		PID:         200,
		Layer:       0,
		Bounds:      domain.Rect{X: 0, Y: 25, Width: 1440, Height: 875},
		IsSensitive: true,
	}

	got := ComputeVisibleSensitiveRegions([]ZWindowLayer{floating, warp}, nil, 14.0)
	if len(got) != 1 || got[0] != warp.Bounds {
		t.Fatalf("floating overlay must not unmask sensitive Warp; got %v, want [%+v]", got, warp.Bounds)
	}
}

func TestSubtractOccludingRects_FragmentCapFailsClosed(t *testing.T) {
	subject := domain.Rect{X: 0, Y: 0, Width: 1000, Height: 1000}
	var occluders []domain.Rect
	// Place many small disjoint occluders strictly inside subject to force >64 strips.
	for row := 0; row < 6; row++ {
		for col := 0; col < 6; col++ {
			occluders = append(occluders, domain.Rect{
				X:      float64(50 + col*150),
				Y:      float64(50 + row*150),
				Width:  20,
				Height: 20,
			})
		}
	}

	got := SubtractOccludingRects([]domain.Rect{subject}, occluders)
	if len(got) == 0 {
		t.Fatal("expected non-empty fragments")
	}
	if len(got) > maxOcclusionFragments {
		t.Fatalf("fragment count %d exceeded cap %d", len(got), maxOcclusionFragments)
	}

	// Verify every sampled pixel outside all occluders remains covered (fail-closed).
	for y := 5; y < 1000; y += 25 {
		for x := 5; x < 1000; x += 25 {
			pt := domain.Point{X: float64(x), Y: float64(y)}
			if pointCovered(occluders, pt) {
				continue
			}
			if !pointCovered(got, pt) {
				t.Fatalf("unoccluded sensitive point %+v escaped masking after cap hit", pt)
			}
		}
	}
}
