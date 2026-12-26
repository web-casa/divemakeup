//go:build linux

package executor

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync/atomic"
	"syscall"
	"testing"
	"time"

	"github.com/web-casa/divemakeup/internal/domain"
)

func TestIssue39LinuxOpenAppDoesNotHangOnInheritedStdio(t *testing.T) {
	binDir := t.TempDir()
	pidFile := filepath.Join(binDir, "child.pid")
	aliveMarker := filepath.Join(binDir, "child.alive")
	fakeScript := filepath.Join(binDir, "gtk-launch")

	script := `#!/bin/sh
if [ "$1" = "org.kde.kate" ]; then
  (
    sleep 0.15
    printf 'child-stdout\n'
    printf 'child-stderr\n' >&2
    printf 'ok\n' > "` + aliveMarker + `"
    exec sleep 15
  ) &
  echo $! > "` + pidFile + `"
  exit 0
fi
printf 'gtk-launch: no such application %s\n' "$1" >&2
exit 1
`
	if err := os.WriteFile(fakeScript, []byte(script), 0o755); err != nil {
		t.Fatalf("write fake gtk-launch: %v", err)
	}
	t.Setenv("PATH", binDir+string(os.PathListSeparator)+os.Getenv("PATH"))
	t.Cleanup(func() {
		raw, err := os.ReadFile(pidFile)
		if err != nil {
			return
		}
		pid, err := strconv.Atoi(strings.TrimSpace(string(raw)))
		if err != nil || pid <= 0 {
			return
		}
		_ = syscall.Kill(pid, syscall.SIGKILL)
	})

	var autoActive atomic.Bool
	var autoCalls atomic.Int32
	exec := newLinuxExecutorWithBackend(Options{
		OnAutomationState: func(active bool) {
			autoActive.Store(active)
			autoCalls.Add(1)
		},
	}, nil)

	start := time.Now()
	out, _, err := exec.ExecuteWithProgress(context.Background(), domain.Action{
		Kind: domain.ActionOpenApp,
		Text: "org.kde.kate",
	})
	elapsed := time.Since(start)
	if err != nil || out != domain.OutcomeSubmitted {
		t.Fatalf("open_app org.kde.kate = (%v, %v), want (submitted, nil)", out, err)
	}
	if elapsed >= 1500*time.Millisecond {
		t.Fatalf("open_app blocked for %v waiting on inherited stdio from detached child", elapsed)
	}
	if autoActive.Load() {
		t.Fatal("automation active flag remained true after open_app returned")
	}
	if autoCalls.Load() < 2 {
		t.Fatalf("expected OnAutomationState toggle on/off, got %d calls", autoCalls.Load())
	}

	// Wait briefly to confirm the detached child successfully wrote to stdout & stderr after open_app returned (no SIGPIPE).
	deadline := time.Now().Add(1500 * time.Millisecond)
	for {
		if raw, rErr := os.ReadFile(aliveMarker); rErr == nil && strings.TrimSpace(string(raw)) == "ok" {
			break
		}
		if time.Now().After(deadline) {
			t.Fatal("detached child did not reach alive marker after writing stdout/stderr (possible SIGPIPE)")
		}
		time.Sleep(25 * time.Millisecond)
	}

	// Confirm missing application still captures stderr from the temp file and preserves [open_app_not_found].
	missOut, _, missErr := exec.ExecuteWithProgress(context.Background(), domain.Action{
		Kind: domain.ActionOpenApp,
		Text: "missing.desktop.App",
	})
	if missOut != domain.OutcomeFailed || missErr == nil || !strings.Contains(missErr.Error(), "[open_app_not_found]") {
		t.Fatalf("missing open_app = (%v, %v), want (failed, [open_app_not_found])", missOut, missErr)
	}
}

func TestIssue39LinuxOpenAppTimeoutAndCancelDoNotMisclassify(t *testing.T) {
	binDir := t.TempDir()
	countFile := filepath.Join(binDir, "hang.count")
	fakeScript := filepath.Join(binDir, "gtk-launch")
	// Write misleading "no such application" stderr before hanging so a broken timeout
	// classifier would mistakenly return [open_app_not_found] or retry remaining candidates.
	script := `#!/bin/sh
echo x >> "` + countFile + `"
printf 'gtk-launch: no such application %s\n' "$1" >&2
exec sleep 15
`
	if err := os.WriteFile(fakeScript, []byte(script), 0o755); err != nil {
		t.Fatalf("write hanging fake gtk-launch: %v", err)
	}
	t.Setenv("PATH", binDir+string(os.PathListSeparator)+os.Getenv("PATH"))

	// 1. Internal per-attempt timeout in runCommandNoPipeOutput must preserve context.DeadlineExceeded.
	start := time.Now()
	outStr, runErr := runCommandNoPipeOutput(context.Background(), 200*time.Millisecond, false, fakeScript, "HangApp")
	if time.Since(start) >= 1500*time.Millisecond {
		t.Fatalf("runCommandNoPipeOutput exceeded internal timeout: %v", time.Since(start))
	}
	if !errors.Is(runErr, context.DeadlineExceeded) || outStr != "" {
		t.Fatalf("runCommandNoPipeOutput timeout = (%q, %v), want (\"\", context.DeadlineExceeded)", outStr, runErr)
	}

	// 2. Parent context deadline stops immediately on the first candidate (no retries, no [open_app_not_found]).
	_ = os.Remove(countFile)
	exec := newLinuxExecutorWithBackend(Options{}, nil)
	ctx, cancel := context.WithTimeout(context.Background(), 250*time.Millisecond)
	defer cancel()
	start = time.Now()
	out, _, err := exec.ExecuteWithProgress(ctx, domain.Action{
		Kind: domain.ActionOpenApp,
		Text: "HangApp",
	})
	if time.Since(start) >= 1500*time.Millisecond {
		t.Fatalf("open_app parent timeout hung for %v", time.Since(start))
	}
	if out != domain.OutcomeUnknown || !errors.Is(err, context.DeadlineExceeded) || strings.Contains(err.Error(), "[open_app_not_found]") {
		t.Fatalf("open_app timeout = (%v, %v), want (OutcomeUnknown, DeadlineExceeded without [open_app_not_found])", out, err)
	}
	rawCount, rErr := os.ReadFile(countFile)
	if rErr != nil {
		t.Fatalf("read hang count file: %v", rErr)
	}
	if gotCalls := len(strings.Fields(string(rawCount))); gotCalls != 1 {
		t.Fatalf("expected exactly 1 gtk-launch attempt on timeout, got %d", gotCalls)
	}
}
