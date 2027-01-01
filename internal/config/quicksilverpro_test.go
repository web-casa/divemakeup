package config

import (
	"slices"
	"strings"
	"testing"
)

func TestQuickSilverProKeySlotAndPresets(t *testing.T) {
	const slot = SecretKeyQuickSilverProAPIKey
	if !slot.Valid() || !slices.Contains(AllTrackedSecretKeys(), slot) || !slices.Contains(HostBoundSecretSlots(), slot) {
		t.Fatalf("slot %q must be valid, tracked, and host-bound", slot)
	}
	if got := TargetVendorLabelForSecretKey(slot); got != "QuickSilver Pro" {
		t.Fatalf("TargetVendorLabelForSecretKey = %q, want QuickSilver Pro", got)
	}
	const canary = "canarySECRET999"
	if adv := CheckAPIKeyPrefixAdvisory(slot, []byte("sk-or-v1-"+canary)); adv == "" || strings.Contains(adv, canary) {
		t.Fatalf("expected a redacted advisory for a foreign key prefix, got %q", adv)
	}

	// Every role offers a preset, and each one resolves to the QuickSilver Pro slot only.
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
		isQSP := strings.HasPrefix(p[0], "quicksilverpro_")
		if got := VendorFallbackSecretKeyForURL(p[1]); (got == slot) != isQSP {
			t.Errorf("preset %q (%s) resolves to key slot %q", name, p[1], got)
		}
		if isQSP {
			roles[strings.Fields(name)[0]] = true
			if strings.Contains(p[2], "/") {
				t.Errorf("preset %q model %q must be a bare model id", name, p[2])
			}
		}
	}
	if len(roles) != 4 {
		t.Fatalf("expected QuickSilver Pro presets for all 4 roles, got %v", roles)
	}
}
