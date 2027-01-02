package config

import (
	"slices"
	"strings"
	"testing"
)

func TestAIAPINetworkKeySlotAndPresets(t *testing.T) {
	const slot = SecretKeyAIAPINetworkAPIKey
	if !slot.Valid() || !slices.Contains(AllTrackedSecretKeys(), slot) || !slices.Contains(HostBoundSecretSlots(), slot) {
		t.Fatalf("slot %q must be valid, tracked, and host-bound", slot)
	}
	if got := TargetVendorLabelForSecretKey(slot); got != "AI API (aiapi.network)" {
		t.Fatalf("TargetVendorLabelForSecretKey = %q, want AI API (aiapi.network)", got)
	}
	const canary = "canarySECRET999"
	if adv := CheckAPIKeyPrefixAdvisory(slot, []byte("sk-or-v1-"+canary)); adv == "" || strings.Contains(adv, canary) {
		t.Fatalf("expected a redacted advisory for a foreign key prefix, got %q", adv)
	}

	// Every role offers a preset, and each one resolves to the AI API slot only.
	urls := map[string][]string{}
	for _, p := range GroundingCloudPresets() {
		urls["grounding "+p.ID] = []string{p.ID, p.BaseURL, p.Model}
	}
	for _, p := range PlannerCloudPresets() {
		urls["planner "+p.ID] = []string{p.ID, p.BaseURL, p.Model}
	}
	for _, p := range CustomPrimaryPresets() {
		urls["primary "+p.ID] = []string{p.ID, p.BaseURL, p.Model}
	}
	for _, p := range DecisionPresets() {
		urls["decision "+p.ID] = []string{p.ID, p.BaseURL, p.Model}
	}
	roles := map[string]bool{}
	for name, p := range urls {
		isOurs := strings.HasPrefix(p[0], "aiapi_network_")
		if got := VendorFallbackSecretKeyForURL(p[1]); (got == slot) != isOurs {
			t.Errorf("preset %q (%s) resolves to key slot %q", name, p[1], got)
		}
		if isOurs {
			roles[strings.Fields(name)[0]] = true
			if p[1] != "https://api.aiapi.network/v1" || strings.Contains(p[2], "/") {
				t.Errorf("preset %q has base URL %q and model %q, want the API host and a bare model ID", name, p[1], p[2])
			}
		}
	}
	if len(roles) != 4 {
		t.Fatalf("expected AI API presets for all 4 roles, got %v", roles)
	}
}
