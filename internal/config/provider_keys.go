package config

import (
	"fmt"
	"strings"
)

const validProviderSecretSlotList = "openai, anthropic (claude), gemini (google), qwen (dashscope, bailian), deepseek, opencode-go (opencode_go), openrouter, trustedrouter, aiapi-network (aiapi_network), moss, doubao, volc-ark (volc_ark), groq, siliconflow, bigmodel (zhipu, glm), modelscope, vercel-gateway (vercel_gateway), custom, lemonade, omlx"

// IsUnsafeProviderArg reports whether raw looks like an accidentally leaked credential
// or malformed flag value rather than a plain provider identifier.
func IsUnsafeProviderArg(raw string) bool {
	if raw == "" {
		return false
	}
	if len(raw) > 32 {
		return true
	}
	if strings.ContainsAny(raw, "=: \t\r\n") {
		return true
	}
	lower := strings.ToLower(raw)
	for _, pfx := range []string{
		"sk-",
		"aiza",
		"ghp_",
		"gho_",
		"ghu_",
		"ghs_",
		"ghr_",
		"github_pat_",
		"xoxb-",
		"xoxp-",
		"xoxa-",
		"xoxr-",
		"akia",
		"gsk_",
		"pplx-",
		"eyj",
	} {
		if strings.HasPrefix(lower, pfx) {
			return true
		}
	}
	return false
}

// ResolveProviderSecretSlot maps a CLI provider name or alias (case-insensitive, trimmed)
// to its authoritative SecretKey slot and, when directly selectable as Provider.Active with
// built-in defaults, its ProviderID (or "" for multi-model/aggregator/local-only slots so
// existing Provider.Active config is never overwritten with an incomplete configuration).
func ResolveProviderSecretSlot(name string) (SecretKey, ProviderID, error) {
	norm := strings.ToLower(strings.TrimSpace(name))
	if norm == "" {
		return "", "", fmt.Errorf("config: provider name is required (valid: %s)", validProviderSecretSlotList)
	}
	if IsUnsafeProviderArg(norm) {
		return "", "", fmt.Errorf("config: invalid provider name format (valid: %s)", validProviderSecretSlotList)
	}
	switch norm {
	case "openai":
		return SecretKeyOpenAIAPIKey, ProviderOpenAI, nil
	case "anthropic", "claude":
		return SecretKeyAnthropicAPIKey, "", nil
	case "gemini", "google":
		return SecretKeyGeminiAPIKey, ProviderGemini, nil
	case "qwen", "dashscope", "bailian":
		return SecretKeyQwenAPIKey, ProviderQwen, nil
	case "deepseek":
		return SecretKeyDeepSeekAPIKey, "", nil
	case "opencode-go", "opencode_go":
		return SecretKeyOpenCodeGoAPIKey, "", nil
	case "openrouter":
		return SecretKeyOpenRouterAPIKey, "", nil
	case "trustedrouter":
		return SecretKeyTrustedRouterAPIKey, "", nil
	case "aiapi-network", "aiapi_network":
		return SecretKeyAIAPINetworkAPIKey, "", nil
	case "moss":
		return SecretKeyMOSSAPIKey, "", nil
	case "doubao":
		return SecretKeyDoubaoAPIKey, ProviderDoubao, nil
	case "volc-ark", "volc_ark":
		return SecretKeyVolcArkAPIKey, "", nil
	case "groq":
		return SecretKeyGroqAPIKey, "", nil
	case "siliconflow":
		return SecretKeySiliconFlowAPIKey, "", nil
	case "bigmodel", "zhipu", "glm":
		return SecretKeyBigModelAPIKey, "", nil
	case "modelscope":
		return SecretKeyModelScopeAPIKey, "", nil
	case "vercel-gateway", "vercel_gateway":
		return SecretKeyVercelGatewayAPIKey, "", nil
	case "custom":
		return SecretKeyCustomAPIKey, "", nil
	case "lemonade":
		return SecretKeyLocalLemonadeAPIKey, "", nil
	case "omlx":
		return SecretKeyLocalOMLXAPIKey, "", nil
	default:
		return "", "", fmt.Errorf("config: unknown provider (valid: %s)", validProviderSecretSlotList)
	}
}
