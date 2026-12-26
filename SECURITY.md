# Security Policy

Dive Makeup takes security seriously. Thank you for helping keep users and their desktops safe through responsible, coordinated disclosure.

## Supported Versions

Security fixes are maintained for the current minor release line. Older releases are not patched; please verify findings against `main` or the latest `0.10.x` release when possible.

| Version | Supported |
| :--- | :---: |
| `0.10.x` | Yes |
| `< 0.10.0` | No |

## Reporting a Vulnerability

Please **do not** open a public GitHub Issue, discussion, or pull request for suspected security vulnerabilities.

- **Preferred channel (encrypted private report & native CVE coordination)**: [GitHub Private Vulnerability Reporting](https://github.com/web-casa/divemakeup/security/advisories/new). When reporting multiple distinct issues through GitHub, submitting one private advisory per root cause is preferred so each item can be triaged, tracked, and patched independently. A single consolidated report is also welcome if preferred.
- **Email fallback**: `security@dive.makeup` — plain text or Markdown only. Please avoid executable or password-protected archive attachments.

Please include:

- Affected version and/or exact commit SHA, plus OS and CPU architecture
- Affected component, file paths, and security invariant or ADR
- Root-cause analysis and minimal text-based reproduction steps (PoC)
- Never attach real API keys, personal passwords, session secrets, or unredacted desktop screenshots/audio

## Threat Model & Security Boundaries

### In Scope

Findings that cross a supported Dive Makeup trust boundary are in scope:

- `SafetyBroker` authorization bypass, IPC peer authentication / `VerifiedPrincipal` spoofing, or `RoleUI` read-only capability escalation ([ADR-0002](docs/adr/0002-m1-readonly-boundaries.md), [ADR-0004](docs/adr/0004-unified-launcher-roleui-ipc.md))
- `cmd/dive-approval` clickjacking, arming/focus/gesture bypass, or `ApprovalChallenge` / `ChallengeNonce` disclosure to proposers ([ADR-0003](docs/adr/0003-m15-controlled-execution.md))
- Indirect prompt injection from untrusted screen content, window titles, or MCP inputs leading to unauthorized OS write execution, local code execution (including CLI bridge tool-execution escape per [ADR-0006](docs/adr/0006-cli-subscription-bridge-trust-boundary.md)), or skill signature verification bypass
- Privacy hard-floor / sensitive-window masking bypass, `SecureInput` / lockscreen fail-closed bypass, or secret leakage (API keys, keychain tokens, session secrets, raw frames/audio) into logs or diagnostics
- Cross-origin or unauthenticated LAN access to loopback-only MCP HTTP/SSE endpoints without explicit opt-in and bearer authentication

### Out of Scope

- Attacks requiring pre-existing arbitrary code execution as the same local OS user (same-UID local process compromise, pre-modified local binaries, or pre-tampered OS Keychain / user home files)
- Expected actions executed when the user explicitly opts into `Full Auto` (`full_auto`, the documented VM/sandbox-only tier) or explicitly approves a challenge in `cmd/dive-approval`
- Denial of service requiring local process termination privileges (`kill` / Task Manager), or malformed manual edits to local config files that fail closed to read-only mode

## Coordinated Disclosure & CVE Policy

- **Acknowledgement**: Maintainers aim to acknowledge valid private reports within **48 hours**.
- **Assessment & Remediation**: Confirmed issues are evaluated against both the reported commit and current `main`, patched privately, and disclosed once a fix is available.
- **Credit & CVEs**: For confirmed vulnerabilities that cross a supported trust boundary and qualify for a CVE, we coordinate attribution, disclosure timing, and CVE assignment via **GitHub Security Advisories (GHSA / GitHub CNA)**.
