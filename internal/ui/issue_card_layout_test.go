package ui

import (
	"testing"

	mygoui "github.com/egoist/mygo/ui"
	"github.com/web-casa/divemakeup/internal/buildflags"
	"github.com/web-casa/divemakeup/internal/control"
)

// The floating window is sized from an estimate of the card; lay every card out for real and make sure
// no action button ends below the window edge.
func TestIssueCardActionsFitTheFloatingWindow(t *testing.T) {
	var issues []control.Issue
	for _, code := range control.AllIssueCodes() {
		issues = append(issues, control.NewIssue(code))
	}
	for _, reason := range []string{"secure_input_active", "terminal_protected", "browser_auth_or_payment_matched"} {
		issues = append(issues, control.NewSensitiveWindowIssue(reason))
	}
	for _, lang := range []Language{LangZH, LangZHTW, LangEN, LangJA, LangDE, LangKO, LangES, LangFR} {
		for _, iss := range issues {
			state := NewLiveBarStateWithLang(mygoui.NewSignal(lang), 1)
			state.SetIssue(&iss)
			height := float32(state.DesiredHeight())
			tt := newVisualTester(t, func() { RenderLiveBar(state) }, float32(liveBarWindowWidth), height)
			tt.Frame()
			for i, act := range iss.Actions {
				if i >= 3 || (act.Kind == control.ActionDismiss && !act.Primary) {
					continue
				}
				label := act.Label(string(lang))
				// Store builds cannot relaunch themselves, so the card words this button differently.
				if act.Kind == control.ActionRestartAfterTCC && buildflags.DisableSelfRelaunch {
					label = tccRestartButtonLabel(lang, true)
				}
				button, ok := tt.Find(label)
				if !ok {
					t.Errorf("%s/%s: action %q is missing", lang, iss.Code, label)
				} else if button.Y+button.H > height {
					t.Errorf("%s/%s: action %q ends at %.0f, window is %.0f", lang, iss.Code, label, button.Y+button.H, height)
				}
			}
			tt.Close()
		}
	}
}
