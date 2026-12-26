package custom

import (
	"context"
	"encoding/json"
	"io"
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

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func TestCustomEndpointPrefersVendorKeyOverCustomSlot(t *testing.T) {
	secrets := config.NewMemorySecretStore()
	if err := secrets.Set(config.SecretKeyCustomAPIKey, []byte("sk-other-gateway")); err != nil {
		t.Fatal(err)
	}
	if err := secrets.Set(config.SecretKeyDeepSeekAPIKey, []byte("sk-deepseek-real")); err != nil {
		t.Fatal(err)
	}
	cfg := config.DefaultConfig()
	cfg.Provider.Active = config.ProviderCustom
	cfg.Provider.CustomProtocol = config.CustomProtocolOpenAI
	cfg.Provider.CustomBaseURL = "https://api.deepseek.com/v1"
	cfg.Provider.CustomModel = "deepseek-flash"
	pol, err := config.BuildSessionPolicy(config.SessionPolicyInput{Config: cfg, SessionID: "sess-ds-key", Epoch: 1, PinnedDisplayID: "disp-1"})
	if err != nil {
		t.Fatalf("BuildSessionPolicy: %v", err)
	}
	prov, err := NewProvider(Options{Secrets: secrets, LanguageDirective: "Reply in English."})
	if err != nil {
		t.Fatalf("NewProvider: %v", err)
	}
	defer func() { _ = prov.Close() }()

	authCh := make(chan string, 1)
	prov.httpClient = &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
		authCh <- r.Header.Get("Authorization")
		return &http.Response{
			StatusCode: http.StatusOK,
			Header:     http.Header{"Content-Type": []string{"application/json"}},
			Body:       io.NopCloser(strings.NewReader(`{"choices":[{"message":{"role":"assistant","content":"ok"}}]}`)),
		}, nil
	})}
	if err := prov.Connect(context.Background(), pol); err != nil {
		t.Fatalf("Connect: %v", err)
	}
	if err := prov.SubmitTurn(context.Background(), realtime.TurnInput{SessionID: pol.SessionID(), Epoch: 1, TurnID: "t1", Text: "hi"}); err != nil {
		t.Fatalf("SubmitTurn: %v", err)
	}
	deadline := time.After(3 * time.Second)
	for done := false; !done; {
		select {
		case ev := <-prov.Events():
			if ev.Kind == realtime.EventError {
				t.Fatalf("turn error: %v", ev.Err)
			}
			done = ev.Kind == realtime.EventTurnComplete
		case <-deadline:
			t.Fatal("turn timed out")
		}
	}
	if got := <-authCh; got != "Bearer sk-deepseek-real" {
		t.Fatalf("expected dedicated DeepSeek key, got Authorization=%q", got)
	}
	other, err := secrets.Get(config.SecretKeyCustomAPIKey)
	if err != nil || string(other) != "sk-other-gateway" {
		t.Fatalf("expected custom.api_key to remain untouched, got %q err=%v", string(other), err)
	}
	config.ZeroBytes(other)
}

func TestOpenCodeQuickStyleKeepsLowReasoningAfterReject(t *testing.T) {
	secrets := config.NewMemorySecretStore()
	if err := secrets.Set(config.SecretKeyOpenCodeGoAPIKey, []byte("sk-opencode-test")); err != nil {
		t.Fatal(err)
	}
	cfg := config.DefaultConfig()
	cfg.Provider.Active = config.ProviderCustom
	cfg.Provider.CustomProtocol = config.CustomProtocolOpenAI
	cfg.Provider.CustomBaseURL = "https://opencode.ai/inference/go/v1"
	cfg.Provider.CustomModel = "deepseek-v4.1-flash"
	pol, err := config.BuildSessionPolicy(config.SessionPolicyInput{Config: cfg, SessionID: "sess-oc-style", Epoch: 1, PinnedDisplayID: "disp-1"})
	if err != nil {
		t.Fatalf("BuildSessionPolicy: %v", err)
	}
	prov, err := NewProvider(Options{Secrets: secrets, LanguageDirective: "Reply in English."})
	if err != nil {
		t.Fatalf("NewProvider: %v", err)
	}
	defer func() { _ = prov.Close() }()

	bodies := make(chan map[string]any, 4)
	prov.httpClient = &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
		var body map[string]any
		_ = json.NewDecoder(r.Body).Decode(&body)
		bodies <- body
		if _, has := body["thinking"]; has {
			return &http.Response{
				StatusCode: http.StatusBadRequest,
				Header:     http.Header{"Content-Type": []string{"application/json"}},
				Body:       io.NopCloser(strings.NewReader(`{"error":"unsupported"}`)),
			}, nil
		}
		return &http.Response{
			StatusCode: http.StatusOK,
			Header:     http.Header{"Content-Type": []string{"application/json"}},
			Body:       io.NopCloser(strings.NewReader(`{"choices":[{"message":{"role":"assistant","content":"ok"}}]}`)),
		}, nil
	})}
	if err := prov.Connect(context.Background(), pol); err != nil {
		t.Fatalf("Connect: %v", err)
	}
	runQuick := func(id string) {
		t.Helper()
		if err := prov.SubmitTurn(context.Background(), realtime.TurnInput{SessionID: pol.SessionID(), Epoch: 1, TurnID: id, Text: "where", Style: config.ResponseStyleFast}); err != nil {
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
	}

	runQuick("oc-1")
	first := <-bodies
	retry := <-bodies
	if _, has := first["thinking"]; !has {
		t.Fatalf("first quick turn should try disabling thinking: %v", first)
	}
	if retry["reasoning_effort"] != "low" {
		t.Fatalf("retry should fall back to reasoning_effort=low: %v", retry)
	}

	runQuick("oc-2")
	second := <-bodies
	if _, has := second["thinking"]; has || len(bodies) != 0 {
		t.Fatalf("second quick turn should skip thinking in a single request: %v (extra=%d)", second, len(bodies))
	}
	if second["reasoning_effort"] != "low" {
		t.Fatalf("second quick turn lost reasoning_effort=low: %v", second)
	}
}
