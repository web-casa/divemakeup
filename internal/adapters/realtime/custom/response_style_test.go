package custom

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/web-casa/divemakeup/internal/config"
	"github.com/web-casa/divemakeup/internal/engine/realtime"
)

// The three response styles must produce three different requests.
func TestResponseStyleChangesRequest(t *testing.T) {
	bodies := make(chan map[string]any, 4)
	var strict atomic.Bool
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		var body map[string]any
		if r.URL.Path == "/v1/chat/completions" && json.NewDecoder(r.Body).Decode(&body) == nil {
			bodies <- body
		}
		if _, has := body["think"]; has && strict.Load() {
			w.WriteHeader(http.StatusBadRequest)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"choices":[{"message":{"role":"assistant","content":"ok"}}]}`))
	}))
	defer srv.Close()

	cfg := config.DefaultConfig()
	cfg.Provider.Active = config.ProviderCustom
	cfg.Provider.CustomProtocol = config.CustomProtocolOpenAI
	cfg.Provider.CustomBaseURL = srv.URL + "/v1"
	cfg.Provider.CustomModel = "deepseek-v4.1-flash"
	pol, err := config.BuildSessionPolicy(config.SessionPolicyInput{Config: cfg, SessionID: "sess-style", Epoch: 1, PinnedDisplayID: "disp-1"})
	if err != nil {
		t.Fatalf("BuildSessionPolicy: %v", err)
	}
	prov, err := NewProvider(Options{Secrets: config.NewMemorySecretStore(), LanguageDirective: "Reply in English."})
	if err != nil {
		t.Fatalf("NewProvider: %v", err)
	}
	defer func() { _ = prov.Close() }()
	if err := prov.Connect(context.Background(), pol); err != nil {
		t.Fatalf("Connect: %v", err)
	}

	turn := func(id string, style config.ResponseStyle) (system string, body map[string]any) {
		t.Helper()
		if err := prov.SubmitTurn(context.Background(), realtime.TurnInput{SessionID: pol.SessionID(), Epoch: 1, TurnID: id, Text: "Where is export?", Style: style}); err != nil {
			t.Fatalf("SubmitTurn %s: %v", id, err)
		}
		deadline := time.After(3 * time.Second)
		for done := false; !done; {
			select {
			case ev := <-prov.Events():
				if ev.Kind == realtime.EventError {
					t.Fatalf("turn %s: %v", id, ev.Err)
				}
				done = ev.Kind == realtime.EventTurnComplete
			case <-deadline:
				t.Fatalf("turn %s timed out", id)
			}
		}
		body = <-bodies
		messages, _ := body["messages"].([]any)
		first, _ := messages[0].(map[string]any)
		system, _ = first["content"].(string)
		return system, body
	}

	fast, fastBody := turn("turn-fast", config.ResponseStyleFast)
	balanced, balancedBody := turn("turn-balanced", config.ResponseStyleBalanced)
	thorough, _ := turn("turn-thorough", config.ResponseStyleThorough)

	if !strings.Contains(fast, "Response style: quick") || !strings.Contains(thorough, "Response style: thorough") {
		t.Fatalf("style directive missing: fast=%q thorough=%q", fast, thorough)
	}
	if strings.Contains(balanced, "Response style") {
		t.Fatalf("balanced must keep the default instructions, got %q", balanced)
	}
	// The language instruction stays after the style, so it has the last word.
	if !strings.HasSuffix(fast, "Reply in English.") {
		t.Fatalf("language directive must come last: %q", fast)
	}
	// A loopback endpoint takes the local-runtime switch.
	if fastBody["think"] != false {
		t.Fatalf("quick style should switch reasoning off: %v", fastBody)
	}
	if _, ok := balancedBody["think"]; ok {
		t.Fatalf("balanced must not change reasoning settings: %v", balancedBody)
	}

	// A strict endpoint rejects the switch once; later quick turns send one request each.
	for len(bodies) > 0 {
		<-bodies
	}
	strict.Store(true)
	turn("turn-strict-1", config.ResponseStyleFast)
	for len(bodies) > 0 {
		<-bodies
	}
	_, again := turn("turn-strict-2", config.ResponseStyleFast)
	if _, has := again["think"]; has || len(bodies) != 0 {
		t.Fatalf("the rejected switch was sent again: %v (extra requests: %d)", again, len(bodies))
	}
}
