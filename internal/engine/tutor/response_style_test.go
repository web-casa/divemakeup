package tutor

import (
	"strings"
	"testing"

	"github.com/web-casa/divemakeup/internal/config"
	"github.com/web-casa/divemakeup/internal/engine/realtime"
)

func TestApplyResponseStyle(t *testing.T) {
	build := func(provider config.ProviderID) *TutorEngine {
		t.Helper()
		cfg := config.DefaultConfig()
		cfg.Provider.Active = provider
		if provider == config.ProviderCustom {
			cfg.Provider.CustomBaseURL = "http://127.0.0.1:11434/v1"
			cfg.Provider.CustomModel = "m"
		}
		pol, err := config.BuildSessionPolicy(config.SessionPolicyInput{Config: cfg, SessionID: "s", Epoch: 1, PinnedDisplayID: "disp-1"})
		if err != nil {
			t.Fatalf("BuildSessionPolicy(%s): %v", provider, err)
		}
		return &TutorEngine{policy: pol}
	}

	// Realtime provider: nothing extra until the style differs from the session's.
	e := build(config.ProviderGemini)
	in := realtime.TurnInput{Text: "hi"}
	e.applyResponseStyle(&in)
	if in.Text != "hi" || in.Style != config.ResponseStyleBalanced {
		t.Fatalf("unchanged style: %q %q", in.Text, in.Style)
	}
	e.SetResponseStyle(config.ResponseStyleFast)
	in = realtime.TurnInput{Text: "hi"}
	e.applyResponseStyle(&in)
	if !strings.HasPrefix(in.Text, "[Response style: quick") || !strings.HasSuffix(in.Text, "hi") {
		t.Fatalf("changed style must travel with typed text: %q", in.Text)
	}
	if !e.StyleAwaitsNewSession() {
		t.Fatal("voice on a realtime session still has the built style")
	}
	e.SetResponseStyle(config.ResponseStyleBalanced)
	in = realtime.TurnInput{Text: "hi"}
	e.applyResponseStyle(&in)
	if !strings.HasPrefix(in.Text, "[Response style: balanced") || e.StyleAwaitsNewSession() {
		t.Fatalf("returning to the built style must override the earlier note: %q", in.Text)
	}
	audio := realtime.TurnInput{AudioPCM16: [][]byte{{0, 0}}}
	e.applyResponseStyle(&audio)
	if audio.Text != "" {
		t.Fatalf("spoken turns must not gain text: %q", audio.Text)
	}

	// The custom and mock providers never get text rewritten.
	for _, kind := range []config.ProviderID{config.ProviderCustom, config.ProviderMock} {
		e := build(kind)
		e.SetResponseStyle(config.ResponseStyleThorough)
		in := realtime.TurnInput{Text: "hi"}
		e.applyResponseStyle(&in)
		if in.Text != "hi" || in.Style != config.ResponseStyleThorough {
			t.Fatalf("%s: %q %q", kind, in.Text, in.Style)
		}
	}
}
