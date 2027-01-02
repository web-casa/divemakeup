package config

import (
	"strings"
	"testing"
)

func TestResolveProviderSecretSlotAllAliases(t *testing.T) {
	cases := []struct {
		input      string
		wantSlot   SecretKey
		wantProvID ProviderID
	}{
		{"openai", SecretKeyOpenAIAPIKey, ProviderOpenAI},
		{"  OpenAI  ", SecretKeyOpenAIAPIKey, ProviderOpenAI},
		{"anthropic", SecretKeyAnthropicAPIKey, ""},
		{"claude", SecretKeyAnthropicAPIKey, ""},
		{"gemini", SecretKeyGeminiAPIKey, ProviderGemini},
		{"google", SecretKeyGeminiAPIKey, ProviderGemini},
		{"qwen", SecretKeyQwenAPIKey, ProviderQwen},
		{"dashscope", SecretKeyQwenAPIKey, ProviderQwen},
		{"bailian", SecretKeyQwenAPIKey, ProviderQwen},
		{"deepseek", SecretKeyDeepSeekAPIKey, ""},
		{"opencode-go", SecretKeyOpenCodeGoAPIKey, ""},
		{"opencode_go", SecretKeyOpenCodeGoAPIKey, ""},
		{"openrouter", SecretKeyOpenRouterAPIKey, ""},
		{"trustedrouter", SecretKeyTrustedRouterAPIKey, ""},
		{"aiapi-network", SecretKeyAIAPINetworkAPIKey, ""},
		{"aiapi_network", SecretKeyAIAPINetworkAPIKey, ""},
		{"moss", SecretKeyMOSSAPIKey, ""},
		{"doubao", SecretKeyDoubaoAPIKey, ProviderDoubao},
		{"volc-ark", SecretKeyVolcArkAPIKey, ""},
		{"volc_ark", SecretKeyVolcArkAPIKey, ""},
		{"groq", SecretKeyGroqAPIKey, ""},
		{"siliconflow", SecretKeySiliconFlowAPIKey, ""},
		{"bigmodel", SecretKeyBigModelAPIKey, ""},
		{"zhipu", SecretKeyBigModelAPIKey, ""},
		{"glm", SecretKeyBigModelAPIKey, ""},
		{"modelscope", SecretKeyModelScopeAPIKey, ""},
		{"vercel-gateway", SecretKeyVercelGatewayAPIKey, ""},
		{"vercel_gateway", SecretKeyVercelGatewayAPIKey, ""},
		{"custom", SecretKeyCustomAPIKey, ""},
		{"lemonade", SecretKeyLocalLemonadeAPIKey, ""},
		{"omlx", SecretKeyLocalOMLXAPIKey, ""},
	}
	for _, tc := range cases {
		slot, provID, err := ResolveProviderSecretSlot(tc.input)
		if err != nil {
			t.Fatalf("ResolveProviderSecretSlot(%q) unexpected error: %v", tc.input, err)
		}
		if slot != tc.wantSlot || provID != tc.wantProvID {
			t.Fatalf("ResolveProviderSecretSlot(%q) = (%q, %q), want (%q, %q)", tc.input, slot, provID, tc.wantSlot, tc.wantProvID)
		}
	}
}

func TestResolveProviderSecretSlotRejectsInvalidAndUnsafe(t *testing.T) {
	badInputs := []string{
		"",
		"   ",
		"nonexistent",
		"sk-leaked-key-12345",
		"AIzaSyLeakedKey12345",
		"ghp_leakedtoken12345",
		"gho_1234567890abcdef",
		"ghu_1234567890abcdef",
		"ghs_1234567890abcdef",
		"ghr_1234567890abcdef",
		"github_pat_1234567890",
		"xoxb-12345-secret",
		"xoxp-12345-secret",
		"xoxa-12345-secret",
		"xoxr-12345-secret",
		"AKIAIOSFODNN7EXAMPLE",
		"gsk_secretvalue12345",
		"pplx-secretvalue12345",
		"eyJhbGciOiJIUzI1NiJ9.payload.sig",
		"superlongarbitrarytokenthatexceeds32bytes",
		"openai=sk-secret",
		"openai:sk-secret",
		"openai sk-secret",
	}
	for _, bad := range badInputs {
		slot, provID, err := ResolveProviderSecretSlot(bad)
		if err == nil {
			t.Fatalf("expected error for %q, got slot=%q provID=%q", bad, slot, provID)
		}
		trimmed := strings.TrimSpace(bad)
		if trimmed != "" {
			if strings.Contains(strings.ToLower(err.Error()), strings.ToLower(trimmed)) {
				t.Fatalf("error message echoed rejected input %q: %v", bad, err)
			}
		}
		for _, secretFrag := range []string{"gho_", "ghu_", "ghs_", "ghr_", "github_pat_", "xoxb-", "xoxp-", "xoxa-", "xoxr-", "AKIA", "akia", "gsk_", "pplx-", "eyJ", "eyj", "superlongarbitrary", "nonexistent"} {
			if strings.Contains(err.Error(), secretFrag) {
				t.Fatalf("error message leaked forbidden fragment %q: %v", secretFrag, err)
			}
		}
		if !strings.Contains(err.Error(), "openai") || !strings.Contains(err.Error(), "lemonade") || !strings.Contains(err.Error(), "omlx") {
			t.Fatalf("error message should list valid provider names, got: %v", err)
		}
	}
}
