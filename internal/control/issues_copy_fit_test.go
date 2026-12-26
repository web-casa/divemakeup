package control

import (
	"testing"
	"unicode"
)

// The floating issue card shows a summary in at most three lines; the way forward is its last sentence,
// so a summary that overflows loses exactly the part the user needs.
func TestIssueSummariesFitTheFloatingCard(t *testing.T) {
	const unitsPerLine = 62 // 13px text in the card: a Latin letter is 1 unit, a CJK glyph 2
	units := func(s string) (n int) {
		for _, r := range s {
			n++
			if unicode.In(r, unicode.Han, unicode.Hiragana, unicode.Katakana, unicode.Hangul) || r >= 0x3000 {
				n++
			}
		}
		return n
	}
	for _, reason := range []string{"secure_input_active", "os_marked_sensitive_app", "password_manager_matched",
		"system_auth_or_lock_matched", "terminal_protected", "browser_auth_or_payment_matched", "custom_keyword_matched"} {
		iss := NewSensitiveWindowIssue(reason)
		for _, lang := range []string{"zh", "zh-TW", "en", "ja", "de", "ko", "es", "fr"} {
			if n := units(iss.Summary(lang)); n > 3*unitsPerLine {
				t.Errorf("%s/%s summary needs %d units, over three card lines: %q", reason, lang, n, iss.Summary(lang))
			}
		}
	}
	codes := append(AllIssueCodes(), IssueOfflineSandboxTextOnly, IssueCustomHTTPTextOnly)
	for _, code := range codes {
		if code == IssueCaptureBackendUnavailable {
			continue // names the Linux portal packages to check; shown with its own settings button
		}
		iss := NewLocalizedIssue(code, NewIssue(IssueNetworkDisconnected).OccurredAt)
		for _, lang := range []string{"zh", "zh-TW", "en", "ja", "de", "ko", "es", "fr"} {
			if n := units(iss.Summary(lang)); n > 3*unitsPerLine {
				t.Errorf("%s/%s summary needs %d units, over three card lines: %q", code, lang, n, iss.Summary(lang))
			}
		}
	}
}
