package tutor

import (
	"github.com/web-casa/divemakeup/internal/config"
	"github.com/web-casa/divemakeup/internal/engine/realtime"
)

// SetResponseStyle changes the response style of a running session. It takes effect on the
// next turn; no security boundary changes, so the session is not rebuilt.
func (e *TutorEngine) SetResponseStyle(style config.ResponseStyle) {
	e.responseStyle.Store(&style)
}

// StyleAwaitsNewSession reports whether the session's instructions still carry an earlier
// style: spoken turns follow it, and typed turns only override it in the message. Only the
// realtime providers fix their instructions that way.
func (e *TutorEngine) StyleAwaitsNewSession() bool {
	cur := e.responseStyle.Load()
	return cur != nil && *cur != e.builtStyle() && e.fixesInstructionsPerSession()
}

func (e *TutorEngine) builtStyle() config.ResponseStyle {
	return config.ResponseStyleFor(e.policy.TurnStyle(), e.policy.DecisionVerifyMode())
}

func (e *TutorEngine) fixesInstructionsPerSession() bool {
	switch e.policy.Provider() {
	case config.ProviderQwen, config.ProviderGemini, config.ProviderOpenAI, config.ProviderDoubao:
		return true
	default:
		return false
	}
}

func (e *TutorEngine) applyResponseStyle(in *realtime.TurnInput) {
	in.Style = e.builtStyle()
	if cur := e.responseStyle.Load(); cur != nil {
		in.Style = *cur
	}
	// A style changed since the session was built travels with the typed text. Once that has
	// happened it is named on every later turn, including a return to the built style, so an
	// earlier note in the history does not keep steering the model.
	if in.Text == "" || !e.fixesInstructionsPerSession() {
		return
	}
	if in.Style != e.builtStyle() {
		e.styleNoted.Store(true)
	}
	if !e.styleNoted.Load() {
		return
	}
	note := in.Style.Directive()
	if note == "" {
		note = "Response style: balanced. Use your normal level of detail and ignore earlier response style instructions."
	}
	in.Text = "[" + note + "]\n\n" + in.Text
}
