package config

// ResponseStyle is the Quick Settings "Response style" choice. It is not stored on its own:
// it is read from the turn style and verification depth that the choice writes.
type ResponseStyle string

const (
	ResponseStyleFast     ResponseStyle = "fast"
	ResponseStyleBalanced ResponseStyle = "balanced"
	ResponseStyleThorough ResponseStyle = "smart"
)

// ResponseStyleFor derives the style from the two config fields behind it.
func ResponseStyleFor(turn TurnStyle, verify VerifyMode) ResponseStyle {
	switch {
	case turn == TurnStyleConciseFast:
		return ResponseStyleFast
	case verify == VerifyModeOSThenVLM || verify == VerifyModeDualBrainBlind:
		return ResponseStyleThorough
	default:
		return ResponseStyleBalanced
	}
}

// Directive is the system-instruction text for the style. Balanced returns "" so the
// provider's default instructions stay as they are. The reply language is set separately.
func (s ResponseStyle) Directive() string {
	switch s {
	case ResponseStyleFast:
		return "Response style: quick. Answer in one or two short sentences. When pointing at something on screen, mark it right away and skip background explanation."
	case ResponseStyleThorough:
		return "Response style: thorough. Before you answer or mark anything, check the target against the current screen. Explain why, give the steps in order, and say what the user should see when it has worked."
	default:
		return ""
	}
}
