package executor

import (
	"context"
	"errors"
	"math"
	"strings"
	"testing"
	"unicode/utf16"
)

func TestWave11ChunkedTypingFastPasteLimit(t *testing.T) {
	cases := []struct {
		text string
		want bool
	}{
		{"", false},
		{"https://example.com/very/long/url/with/more/than/sixteen/chars", true},
		{"中文短句", true},
		{"12345678901", true}, // 11 runes <= 16
		{strings.Repeat("a", 16), true},
		{strings.Repeat("a", 17), false},
		{strings.Repeat("中", 17), false},
		{"hello\x00world", false},
	}
	for _, tc := range cases {
		if got := shouldUseClipboardFastPasteForChunkedTyping(tc.text); got != tc.want {
			t.Fatalf("shouldUseClipboardFastPasteForChunkedTyping(%q) = %v, want %v", tc.text, got, tc.want)
		}
	}
}

func TestWave11CountCompleteUTF16Runes(t *testing.T) {
	if got := countCompleteUTF16Runes(utf16.Encode([]rune("abc中😀"))); got != 5 {
		t.Fatalf("expected 5 runes, got %d", got)
	}
	// Trailing unpaired high surrogate must NOT be counted as completed.
	if got := countCompleteUTF16Runes([]uint16{'a', 'b', 0xD83D}); got != 2 {
		t.Fatalf("expected 2 complete runes with unpaired high surrogate, got %d", got)
	}
}

func TestWave11TypeUTF16ChunksCancelAndPartialAccounting(t *testing.T) {
	text := "123456789012345😀abcdefghijklmnop"
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()

	var chunksSent int
	dispatched, unconfirmed, err := typeUTF16Chunks(
		ctx,
		text,
		false,
		func(chunk []uint16) (int, error) {
			chunksSent++
			if chunksSent == 1 {
				// Simulate physical key takeover arriving right after chunk 1 completes.
				cancel()
			}
			return len(chunk), nil
		},
		nil,
	)
	if !errors.Is(err, context.Canceled) {
		t.Fatalf("expected context.Canceled, got %v", err)
	}
	if !unconfirmed || chunksSent != 1 || dispatched != 15 {
		t.Fatalf("expected chunksSent=1 dispatched=15 unconfirmed=true, got chunks=%d dispatched=%d unconfirmed=%v", chunksSent, dispatched, unconfirmed)
	}

	// Partial failure inside chunk counts only complete attempted runes.
	dispatched, unconfirmed, err = typeUTF16Chunks(
		context.Background(),
		"abcdefghij",
		false,
		func(_ []uint16) (int, error) {
			return 4, errors.New("partial send")
		},
		nil,
	)
	if err == nil || !unconfirmed || dispatched != 4 {
		t.Fatalf("expected dispatched=4 unconfirmed=true err!=nil, got dispatched=%d unconfirmed=%v err=%v", dispatched, unconfirmed, err)
	}
}

func TestWave11WindowsWindowBandHelpers(t *testing.T) {
	for _, allowed := range []uint32{0, 1} {
		if isProtectedWindowBand(allowed) {
			t.Fatalf("band %d should be allowed", allowed)
		}
	}
	for _, blocked := range []uint32{2, 3, 16, 17, 18} {
		if !isProtectedWindowBand(blocked) {
			t.Fatalf("band %d should be protected", blocked)
		}
	}
	if !isAllowedInputDesktopName("Default") || !isAllowedInputDesktopName("default") {
		t.Fatal("Default input desktop must be allowed")
	}
	for _, desk := range []string{"", "Winlogon", "Screen-saver", "Disconnect"} {
		if isAllowedInputDesktopName(desk) {
			t.Fatalf("desktop %q must be blocked", desk)
		}
	}
}

func TestNormalizeDarwinScrollAxis(t *testing.T) {
	if l, p := normalizeDarwinScrollAxis(0); l != 0 || p != 0 {
		t.Fatalf("zero delta got (%d,%d)", l, p)
	}
	// Wheel-notch scale (-4 lines -> -144pt).
	if l, p := normalizeDarwinScrollAxis(-4); l != -4 || p != -144 {
		t.Fatalf("notch delta -4 got (%d,%d), want (-4,-144)", l, p)
	}
	// Pixel scale (-240px -> ~-7 lines, -240pt; -480px -> ~-13 lines, -480pt).
	if l, p := normalizeDarwinScrollAxis(-240); l != -7 || p != -240 {
		t.Fatalf("pixel delta -240 got (%d,%d), want (-7,-240)", l, p)
	}
	if l, p := normalizeDarwinScrollAxis(-480); l != -13 || p != -480 {
		t.Fatalf("pixel delta -480 got (%d,%d), want (-13,-480)", l, p)
	}
	// Extreme pixel delta clamped to ±960pt.
	if l, p := normalizeDarwinScrollAxis(5000); l <= 0 || p != 960 {
		t.Fatalf("extreme delta 5000 got (%d,%d), want (>0, 960)", l, p)
	}
}

func TestCrossPlatformScrollNormalizers(t *testing.T) {
	// Windows WHEEL_DELTA (120 per notch; |delta| > 24 treated as pixels at 36px/notch, clamped +-960px).
	for _, tc := range []struct {
		in   float64
		want int32
	}{
		{0, 0},
		{math.NaN(), 0},
		{math.Inf(1), 0},
		{math.Inf(-1), 0},
		{-3, -360},
		{3, 360},
		{0.5, 60},
		{0.001, 1},
		{-0.001, -1},
		{-120, -400},
		{-360, -1200},
		{5000, 3200},
		{-5000, -3200},
	} {
		if got := normalizeWindowsScrollWheelData(tc.in); got != tc.want {
			t.Errorf("normalizeWindowsScrollWheelData(%v) = %d, want %d", tc.in, got, tc.want)
		}
	}

	// Linux X11 wheel-button click count.
	for _, tc := range []struct {
		in   float64
		want int
	}{
		{0, 0},
		{math.NaN(), 0},
		{math.Inf(1), 0},
		{-3, -3},
		{0.3, 1},
		{-360, -10},
		{-5000, -27},
	} {
		if got := normalizeLinuxX11ScrollSteps(tc.in); got != tc.want {
			t.Errorf("normalizeLinuxX11ScrollSteps(%v) = %d, want %d", tc.in, got, tc.want)
		}
	}

	// Linux Wayland virtual pointer surface units (15.0 per notch; |delta| > 24 normalized at 36px/notch, clamped +-960px).
	for _, tc := range []struct {
		in   float64
		want float64
	}{
		{0, 0},
		{math.NaN(), 0},
		{math.Inf(-1), 0},
		{-3, -45},
		{-360, -150},
		{120, 50},
		{5000, 400},
		{-5000, -400},
	} {
		if got := normalizeWaylandVirtualScrollAxis(tc.in); math.Abs(got-tc.want) > 1e-9 {
			t.Errorf("normalizeWaylandVirtualScrollAxis(%v) = %v, want %v", tc.in, got, tc.want)
		}
	}

	// Linux Wayland XDG RemoteDesktop Portal discrete steps (preserve [-240, 240] for KDE Plasma 6).
	for _, tc := range []struct {
		in   float64
		want int32
	}{
		{0, 0},
		{math.NaN(), 0},
		{math.Inf(1), 0},
		{-5, -5},
		{-50, -50},
		{-0.3, -1},
		{0.3, 1},
		{-5000, -240},
		{5000, 240},
	} {
		if got := normalizePortalDiscreteScrollSteps(tc.in); got != tc.want {
			t.Errorf("normalizePortalDiscreteScrollSteps(%v) = %d, want %d", tc.in, got, tc.want)
		}
	}

	// macOS horizontal scroll negation contract exercised through normalizeDarwinScrollDeltas:
	// DeltaX=+120 (scroll right) negates to negative CoreGraphics Axis 2; DeltaY=-360 stays negative.
	lineDX, ptDX, lineDY, ptDY := normalizeDarwinScrollDeltas(120, -360)
	if lineDX >= 0 || ptDX != -120 || lineDY >= 0 || ptDY != -360 {
		t.Errorf("normalizeDarwinScrollDeltas(120, -360) = (%d,%d,%d,%d), want (<0,-120,<0,-360)", lineDX, ptDX, lineDY, ptDY)
	}
}
