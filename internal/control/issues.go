package control

import (
	"context"
	"errors"
	"strings"
	"time"
)

// IssueSeverity classifies user-facing severity for structured Issue/Action cards.
type IssueSeverity string

const (
	IssueSeverityInfo     IssueSeverity = "info"
	IssueSeverityWarning  IssueSeverity = "warning"
	IssueSeverityError    IssueSeverity = "error"
	IssueSeverityCritical IssueSeverity = "critical"
)

// IssueCode uniquely identifies one of the 20 structured M1 Tutor runtime issues.
type IssueCode string

const (
	IssueScreenPermissionRequired      IssueCode = "screen_permission_required"
	IssueScreenPermissionRestartNeeded IssueCode = "screen_permission_restart_needed"
	IssueMicPermissionDenied           IssueCode = "mic_permission_denied"
	IssueAPIKeyMissing                 IssueCode = "api_key_missing"
	IssueAPIKeyRejected                IssueCode = "api_key_rejected"
	IssueWorkspaceIDRequired           IssueCode = "workspace_id_required"
	IssueSecretStoreUnavailable        IssueCode = "secret_store_unavailable"
	IssueNoAuthorizedDisplay           IssueCode = "no_authorized_display"
	IssueSensitiveWindowPaused         IssueCode = "sensitive_window_paused"
	IssueSelfPollutionDetected         IssueCode = "self_pollution_detected"
	IssueExclusionDegraded             IssueCode = "exclusion_degraded"
	IssueNetworkDisconnected           IssueCode = "network_disconnected"
	IssueBudgetSoftWarning             IssueCode = "budget_soft_warning"
	IssueBudgetHardLimitReached        IssueCode = "budget_hard_limit_reached"
	IssueHotkeyUnavailable             IssueCode = "hotkey_unavailable"
	IssueTogglePTTTimeout              IssueCode = "toggle_ptt_timeout"
	IssueReauthorizationRequired       IssueCode = "reauthorization_required"
	IssueSessionNotStarted             IssueCode = "session_not_started"
	IssueCaptureBackendUnavailable     IssueCode = "capture_backend_unavailable"
	IssueCaptureTransientBusy          IssueCode = "capture_transient_busy"
)

// IssueActionKind enumerates purely declarative user-clickable actions attached to an Issue.
// Pure-core control NEVER executes OS commands directly; execution lives strictly in internal/ui
// via explicit user clicks through narrow adapters/mygo bindings.
type IssueActionKind string

const (
	ActionOpenScreenSettings IssueActionKind = "open_screen_settings"
	ActionOpenMicSettings    IssueActionKind = "open_mic_settings"
	ActionRecheckPermissions IssueActionKind = "recheck_permissions"
	ActionRestartAfterTCC    IssueActionKind = "restart_after_tcc"
	ActionContinueTextOnly   IssueActionKind = "continue_text_only"
	ActionOpenSettings       IssueActionKind = "open_settings"
	ActionRetrySession       IssueActionKind = "retry_session"
	ActionSwitchProvider     IssueActionKind = "switch_provider"
	ActionTryOfflineSandbox  IssueActionKind = "try_offline_sandbox"
	ActionResumeWhenSafe     IssueActionKind = "resume_when_safe"
	ActionEndSession         IssueActionKind = "end_session"
	ActionDismiss            IssueActionKind = "dismiss"
)

// IssueAction pairs a declarative action kind with bilingual button labels (single i18n source of truth).
type IssueAction struct {
	Kind    IssueActionKind
	LabelZH string
	LabelEN string
	Primary bool
}

// Label returns the localized button label for lang across all 8 supported languages (default zh).
func (a IssueAction) Label(lang string) string {
	norm := normalizeIssueLang(lang)
	if norm == "zh" {
		return a.LabelZH
	}
	if norm == "en" {
		return a.LabelEN
	}
	if m, ok := localizedActionLabels[norm]; ok {
		if txt, exists := m[a.Kind]; exists && txt != "" {
			return txt
		}
	}
	return a.LabelEN
}

// Issue is a structured, PII-free, secret-free, actionable runtime issue card.
// Raw upstream error payloads, API keys, URL queries, and WSS close reasons MUST NEVER
// be embedded in any field of Issue.
type Issue struct {
	Code       IssueCode
	SubReason  string // Optional allowlisted non-PII sub-reason (e.g. "secure_input_active", "terminal_protected").
	Severity   IssueSeverity
	TitleZH    string
	TitleEN    string
	SummaryZH  string
	SummaryEN  string
	Actions    []IssueAction
	OccurredAt time.Time
}

// SanitizeSensitiveSubReason enforces a closed allowlist of non-PII sensitive pause reason tokens.
func SanitizeSensitiveSubReason(raw string) string {
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case "secure_input_active",
		"os_marked_sensitive_app",
		"password_manager_matched",
		"system_auth_or_lock_matched",
		"terminal_protected",
		"browser_auth_or_payment_matched",
		"custom_keyword_matched":
		return strings.ToLower(strings.TrimSpace(raw))
	default:
		return ""
	}
}

func extractSensitiveSubReasonFromMsg(lowerMsg string) string {
	for _, tok := range []string{
		"secure_input_active",
		"terminal_protected",
		"browser_auth_or_payment_matched",
		"password_manager_matched",
		"system_auth_or_lock_matched",
		"os_marked_sensitive_app",
		"custom_keyword_matched",
	} {
		if strings.Contains(lowerMsg, "["+tok+"]") || strings.Contains(lowerMsg, tok) {
			return tok
		}
	}
	return ""
}

// NewSensitiveWindowIssue constructs an IssueSensitiveWindowPaused card enriched with a
// strictly allowlisted, zero-PII sub-reason so users immediately see whether macOS global
// Secure Keyboard Entry, a protected terminal, a sign-in browser tab, or a password manager
// triggered Safety Paused.
func NewSensitiveWindowIssue(subReason string) Issue {
	iss := NewIssue(IssueSensitiveWindowPaused)
	clean := SanitizeSensitiveSubReason(subReason)
	if clean == "" {
		return iss
	}
	iss.SubReason = clean
	if zh, en, ok := sensitiveSubReasonSummariesBilingual(clean); ok {
		iss.SummaryZH = zh
		iss.SummaryEN = en
	}
	return iss
}

// Title returns the localized title for lang across all 8 supported languages (default zh).
func (i Issue) Title(lang string) string {
	norm := normalizeIssueLang(lang)
	if norm == "zh" {
		return i.TitleZH
	}
	if norm == "en" {
		return i.TitleEN
	}
	if m, ok := localizedIssueTexts[norm]; ok {
		if txt, exists := m[i.Code]; exists && txt.Title != "" {
			return txt.Title
		}
	}
	return i.TitleEN
}

// Summary returns the localized summary for lang across all 8 supported languages (default zh).
func (i Issue) Summary(lang string) string {
	norm := normalizeIssueLang(lang)
	if i.Code == IssueSensitiveWindowPaused {
		if sub := SanitizeSensitiveSubReason(i.SubReason); sub != "" {
			if txt, ok := localizedSensitiveSubReasonSummary(norm, sub); ok {
				return txt
			}
		}
	}
	if norm == "zh" {
		return i.SummaryZH
	}
	if norm == "en" {
		return i.SummaryEN
	}
	if m, ok := localizedIssueTexts[norm]; ok {
		if txt, exists := m[i.Code]; exists && txt.Summary != "" {
			return txt.Summary
		}
	}
	return i.SummaryEN
}

func makeAction(kind IssueActionKind, primary bool) IssueAction {
	zh, en := ActionLabels(kind)
	return IssueAction{
		Kind:    kind,
		LabelZH: zh,
		LabelEN: en,
		Primary: primary,
	}
}

// ActionLabels returns the canonical bilingual button text for kind.
func ActionLabels(kind IssueActionKind) (zh, en string) {
	switch kind {
	case ActionOpenScreenSettings:
		return "打开屏幕录制设置", "Open Screen Recording Settings"
	case ActionOpenMicSettings:
		return "打开麦克风设置", "Open Microphone Settings"
	case ActionRecheckPermissions:
		return "重新检查权限", "Recheck Permissions"
	case ActionRestartAfterTCC:
		return "重启以生效", "Restart to Apply"
	case ActionContinueTextOnly:
		return "先打字", "Type Instead"
	case ActionOpenSettings:
		return "打开设置", "Open Settings"
	case ActionRetrySession:
		return "再试一次", "Try Again"
	case ActionSwitchProvider:
		return "换一个 AI", "Use Another AI"
	case ActionTryOfflineSandbox:
		return "先离线练习", "Practice Offline"
	case ActionResumeWhenSafe:
		return "继续", "Resume"
	case ActionEndSession:
		return "结束会话", "End Session"
	case ActionDismiss:
		return "知道了", "Dismiss"
	default:
		return "关闭", "Close"
	}
}

// AllIssueCodes returns all 20 canonical M1 IssueCode values in deterministic order.
func AllIssueCodes() []IssueCode {
	return []IssueCode{
		IssueScreenPermissionRequired,
		IssueScreenPermissionRestartNeeded,
		IssueMicPermissionDenied,
		IssueAPIKeyMissing,
		IssueAPIKeyRejected,
		IssueWorkspaceIDRequired,
		IssueSecretStoreUnavailable,
		IssueNoAuthorizedDisplay,
		IssueSensitiveWindowPaused,
		IssueSelfPollutionDetected,
		IssueExclusionDegraded,
		IssueNetworkDisconnected,
		IssueBudgetSoftWarning,
		IssueBudgetHardLimitReached,
		IssueHotkeyUnavailable,
		IssueTogglePTTTimeout,
		IssueReauthorizationRequired,
		IssueSessionNotStarted,
		IssueCaptureBackendUnavailable,
		IssueCaptureTransientBusy,
	}
}

// NewIssue builds a fully populated, bilingual, zero-secret structured Issue for code.
func NewIssue(code IssueCode) Issue {
	now := time.Now()
	switch code {
	case IssueScreenPermissionRequired:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityError,
			TitleZH:    "小潜看不到屏幕",
			TitleEN:    "Dive Makeup can't see your screen",
			SummaryZH:  "在系统设置里打开「屏幕录制」权限，再点重新检查。也可以先离线练习。",
			SummaryEN:  "Turn on Screen Recording in System Settings, then recheck. You can also practice offline first.",
			Actions:    []IssueAction{makeAction(ActionOpenScreenSettings, true), makeAction(ActionRecheckPermissions, false), makeAction(ActionTryOfflineSandbox, false), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueScreenPermissionRestartNeeded:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityWarning,
			TitleZH:    "重启一下才能生效",
			TitleEN:    "Restart to finish granting access",
			SummaryZH:  "macOS 开启屏幕录制后要重启应用。重启后会回到刚才这一步。",
			SummaryEN:  "macOS applies Screen Recording after a relaunch. Dive Makeup resumes this step afterwards.",
			Actions:    []IssueAction{makeAction(ActionRestartAfterTCC, true), makeAction(ActionRecheckPermissions, false), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueMicPermissionDenied:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityWarning,
			TitleZH:    "听不到你说话",
			TitleEN:    "Can't hear you",
			SummaryZH:  "麦克风没有授权或设备不可用。打字照常能用；要用语音，请到系统设置里打开。",
			SummaryEN:  "The microphone is off or unavailable. Typing still works; to use voice, turn it on in System Settings.",
			Actions:    []IssueAction{makeAction(ActionContinueTextOnly, true), makeAction(ActionOpenMicSettings, false), makeAction(ActionRecheckPermissions, false)},
			OccurredAt: now,
		}
	case IssueAPIKeyMissing:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityWarning,
			TitleZH:    "还没有连接 AI",
			TitleEN:    "No AI connected yet",
			SummaryZH:  "到设置里填一个 API 密钥（只存在本机系统钥匙串里），或先离线练习。",
			SummaryEN:  "Add an API key in Settings (kept only in your OS keychain), or practice offline first.",
			Actions:    []IssueAction{makeAction(ActionOpenSettings, true), makeAction(ActionTryOfflineSandbox, false), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueAPIKeyRejected:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityError,
			TitleZH:    "AI 不接受这个密钥",
			TitleEN:    "The AI rejected this key",
			SummaryZH:  "密钥可能填错、过期或没有权限。到设置里重新粘贴一次，或换一个 AI。",
			SummaryEN:  "It may be mistyped, expired or lack access. Paste it again in Settings, or use another AI.",
			Actions:    []IssueAction{makeAction(ActionOpenSettings, true), makeAction(ActionSwitchProvider, false), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueWorkspaceIDRequired:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityWarning,
			TitleZH:    "Workspace ID 格式不对",
			TitleEN:    "Check the Workspace ID",
			SummaryZH:  "填专属空间的 ID（只含字母、数字和连字符），或者留空使用默认地址。",
			SummaryEN:  "Use your dedicated workspace ID (letters, digits, hyphens), or leave it empty for the default.",
			Actions:    []IssueAction{makeAction(ActionOpenSettings, true), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueSecretStoreUnavailable:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityError,
			TitleZH:    "打不开系统钥匙串",
			TitleEN:    "Can't open the OS keychain",
			SummaryZH:  "暂时没法读写密钥，也不会改存成明文文件。解锁钥匙串后再试，或先离线练习。",
			SummaryEN:  "Keys are never written to plain files. Unlock the keychain and retry, or practice offline.",
			Actions:    []IssueAction{makeAction(ActionTryOfflineSandbox, true), makeAction(ActionOpenSettings, false), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueNoAuthorizedDisplay:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityWarning,
			TitleZH:    "还没选要看哪块屏幕",
			TitleEN:    "No screen selected to share",
			SummaryZH:  "没有可用的授权屏幕（可能刚拔掉了显示器），已停止共享。到设置里重新勾选。",
			SummaryEN:  "No authorized display is available (was one unplugged?). Sharing stopped; pick one in Settings.",
			Actions:    []IssueAction{makeAction(ActionOpenSettings, true), makeAction(ActionTryOfflineSandbox, false), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueSensitiveWindowPaused:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityWarning,
			TitleZH:    "遇到敏感画面，已暂停",
			TitleEN:    "Paused for a sensitive screen",
			SummaryZH:  "可能有密码、登录或付款信息，截屏和录音都停了。回到普通窗口后点继续。",
			SummaryEN:  "It may show passwords, sign-in or payment, so capture and mic stopped. Switch windows, then resume.",
			Actions:    []IssueAction{makeAction(ActionResumeWhenSafe, true), makeAction(ActionEndSession, false), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueSelfPollutionDetected:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityCritical,
			TitleZH:    "为了安全，已停止发送画面",
			TitleEN:    "Screen upload stopped for safety",
			SummaryZH:  "Dive Makeup 自己的窗口可能被截进了画面。请结束这次对话，再重新开始。",
			SummaryEN:  "Dive Makeup's own windows may have been captured. End this session and start a new one.",
			Actions:    []IssueAction{makeAction(ActionEndSession, true), makeAction(ActionRetrySession, false), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueExclusionDegraded:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityWarning,
			TitleZH:    "有些窗口无法排除在截屏外",
			TitleEN:    "Some windows can't be excluded",
			SummaryZH:  "系统没法保证把 Dive Makeup 的所有窗口排除在截屏外。别在这些窗口里放私密内容。",
			SummaryEN:  "The system can't keep all of Dive Makeup's windows out of captures. Keep private things out of them.",
			Actions:    []IssueAction{makeAction(ActionDismiss, true), makeAction(ActionEndSession, false)},
			OccurredAt: now,
		}
	case IssueNetworkDisconnected:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityError,
			TitleZH:    "和 AI 的连接断了",
			TitleEN:    "Lost the connection to the AI",
			SummaryZH:  "连接中断，或这一步没能完成。检查网络后再试一次。",
			SummaryEN:  "The connection dropped or this step did not finish. Check your network and try again.",
			Actions:    []IssueAction{makeAction(ActionRetrySession, true), makeAction(ActionSwitchProvider, false), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueBudgetSoftWarning:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityWarning,
			TitleZH:    "这次花费到提醒值了",
			TitleEN:    "Spending reached your reminder",
			SummaryZH:  "可以继续用，也可以在设置里调整预算，或结束这次对话。",
			SummaryEN:  "You can keep going, adjust the budget in Settings, or end the session.",
			Actions:    []IssueAction{makeAction(ActionDismiss, true), makeAction(ActionOpenSettings, false), makeAction(ActionEndSession, false)},
			OccurredAt: now,
		}
	case IssueBudgetHardLimitReached:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityError,
			TitleZH:    "到上限了，已停止",
			TitleEN:    "Limit reached, session stopped",
			SummaryZH:  "到了你设的费用或时长上限，对话已自动停止。调高上限后可以重新开始。",
			SummaryEN:  "Your spending or time limit was reached. Raise it in Settings to start again.",
			Actions:    []IssueAction{makeAction(ActionOpenSettings, true), makeAction(ActionEndSession, false), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueHotkeyUnavailable:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityWarning,
			TitleZH:    "快捷键被占用了",
			TitleEN:    "A shortcut is taken",
			SummaryZH:  "可能是别的应用占用了语音或急停快捷键。悬浮条和托盘菜单照样能用。",
			SummaryEN:  "Another app may hold the voice or emergency-stop shortcut. The bar and tray menu still work.",
			Actions:    []IssueAction{makeAction(ActionDismiss, true)},
			OccurredAt: now,
		}
	case IssueTogglePTTTimeout:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityWarning,
			TitleZH:    "录音太久，已取消",
			TitleEN:    "Recording too long, cancelled",
			SummaryZH:  "超过了单次录音上限，这段没有提交给 AI 处理。需要的话再说一次。",
			SummaryEN:  "It passed the recording limit and was not submitted to the AI. Say it again if needed.",
			Actions:    []IssueAction{makeAction(ActionDismiss, true), makeAction(ActionOpenSettings, false)},
			OccurredAt: now,
		}
	case IssueReauthorizationRequired:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityInfo,
			TitleZH:    "设置变了，旧对话已结束",
			TitleEN:    "Settings changed, session ended",
			SummaryZH:  "AI、屏幕、麦克风或隐私设置改过了。确认没问题后重新开始。",
			SummaryEN:  "The AI, screen, microphone or privacy settings changed. Start a new session to apply them.",
			Actions:    []IssueAction{makeAction(ActionRetrySession, true), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueSessionNotStarted:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityInfo,
			TitleZH:    "还没开始对话",
			TitleEN:    "No session running yet",
			SummaryZH:  "先开始对话再说话；如果开始不了，到设置里看看 AI 有没有配好。",
			SummaryEN:  "Start a session before talking. If it will not start, check your AI in Settings.",
			Actions:    []IssueAction{makeAction(ActionRetrySession, true), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueCaptureBackendUnavailable:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityError,
			TitleZH:    "当前桌面环境暂无法采集屏幕",
			TitleEN:    "Screen Capture Unavailable on This Desktop",
			SummaryZH:  "当前桌面会话无法启动原生屏幕采集（Linux Wayland 请确认已安装 xdg-desktop-portal 与 PipeWire；X11 请确认 DISPLAY 正常）。您也可以在设置中将屏幕共享设为「关闭」，以纯语音/文字模式继续使用。",
			SummaryEN:  "Native desktop capture is unavailable in this environment (on Linux Wayland check xdg-desktop-portal and PipeWire; on X11 check DISPLAY). You can switch Screen Sharing to Disabled in Settings for voice/text-only mode.",
			Actions:    []IssueAction{makeAction(ActionOpenSettings, true), makeAction(ActionRetrySession, false), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	case IssueCaptureTransientBusy:
		return Issue{
			Code:       code,
			Severity:   IssueSeverityWarning,
			TitleZH:    "画面正在变化",
			TitleEN:    "The screen was changing",
			SummaryZH:  "截屏时窗口刚好在切换，这次没有使用。等画面停下来再试。",
			SummaryEN:  "A window moved during capture, so nothing was used. Try again once it settles.",
			Actions:    []IssueAction{makeAction(ActionRetrySession, true), makeAction(ActionDismiss, false)},
			OccurredAt: now,
		}
	default:
		return Issue{
			Code:       IssueNetworkDisconnected,
			Severity:   IssueSeverityError,
			TitleZH:    "实时会话发生异常",
			TitleEN:    "Realtime Session Error",
			SummaryZH:  "操作未能完成。出于隐私与凭据安全保护已隐藏原始底层详情，请重试或检查设置。",
			SummaryEN:  "The operation could not complete. Raw low-level details are redacted for privacy and credential safety; please retry or check Settings.",
			Actions:    []IssueAction{makeAction(ActionRetrySession, true), makeAction(ActionOpenSettings, false)},
			OccurredAt: now,
		}
	}
}

// ClassifyError maps an arbitrary error into a safe, secret-free structured Issue.
// It strictly inspects sentinel errors and bounded fixed keywords WITHOUT EVER copying
// err.Error(), URLs, keys, HTTP response bodies, or WSS close reasons into the returned Issue.
func ClassifyError(err error) Issue {
	if err == nil {
		return NewIssue(IssueNetworkDisconnected)
	}
	if errors.Is(err, ErrBudgetExhausted) {
		return NewIssue(IssueBudgetHardLimitReached)
	}

	// Inspect lowercased error message strictly for classification; NEVER copy any slice of msg into Issue.
	// Specific capture/portal/reauth keywords run BEFORE generic context.DeadlineExceeded so wrapped
	// Wayland Portal / PipeWire timeouts never misclassify as IssueNetworkDisconnected.
	msg := strings.ToLower(err.Error())
	switch {
	case strings.Contains(msg, "portal screencast canceled") || strings.Contains(msg, "screencast canceled") ||
		strings.Contains(msg, "screencast cancelled") || strings.Contains(msg, "portal permission denied"):
		return NewIssue(IssueScreenPermissionRequired)
	case strings.Contains(msg, "native desktop capture") || strings.Contains(msg, "capture backend unavailable") ||
		strings.Contains(msg, "portal screencast") || strings.Contains(msg, "pipewire") ||
		strings.Contains(msg, "x11 capture") || strings.Contains(msg, "headless linux session"):
		return NewIssue(IssueCaptureBackendUnavailable)
	case strings.Contains(msg, "self-pollut") || strings.Contains(msg, "self_pollut") ||
		strings.Contains(msg, "exclusion failed") || strings.Contains(msg, "exclusion unverified"):
		return NewIssue(IssueSelfPollutionDetected)
	case strings.Contains(msg, "sensitive window") || strings.Contains(msg, "sensitive or secure-input") ||
		strings.Contains(msg, "secure-input") || strings.Contains(msg, "secure input"):
		return NewSensitiveWindowIssue(extractSensitiveSubReasonFromMsg(msg))
	case strings.Contains(msg, "no authorized display") || strings.Contains(msg, "screen sharing disabled") || strings.Contains(msg, "share disabled"):
		return NewIssue(IssueNoAuthorizedDisplay)
	case strings.Contains(msg, "workspace_id") || strings.Contains(msg, "workspace id"):
		return NewIssue(IssueWorkspaceIDRequired)
	case strings.Contains(msg, "secret store unsupported") || strings.Contains(msg, "keychain") ||
		strings.Contains(msg, "credential store") || strings.Contains(msg, "credential manager") ||
		strings.Contains(msg, "secitem") || strings.Contains(msg, "errsec"):
		return NewIssue(IssueSecretStoreUnavailable)
	case strings.Contains(msg, "secret not found") || strings.Contains(msg, "api key missing") || strings.Contains(msg, "missing api key"):
		return NewIssue(IssueAPIKeyMissing)
	case strings.Contains(msg, "unauthorized") || strings.Contains(msg, "forbidden") ||
		strings.Contains(msg, "401") || strings.Contains(msg, "403") ||
		strings.Contains(msg, "invalid api key") || strings.Contains(msg, "authentication failed") ||
		strings.Contains(msg, "auth rejected"):
		return NewIssue(IssueAPIKeyRejected)
	case strings.Contains(msg, "screen recording") || strings.Contains(msg, "screen_recording") || strings.Contains(msg, "tcc"):
		return NewIssue(IssueScreenPermissionRequired)
	case strings.Contains(msg, "microphone") || strings.Contains(msg, "mic denied") ||
		strings.Contains(msg, "audiocapture") || strings.Contains(msg, "audio input") ||
		strings.Contains(msg, "no audio") || strings.Contains(msg, "device_invalidated") ||
		strings.Contains(msg, "iaudiocaptureclient"):
		return NewIssue(IssueMicPermissionDenied)
	case strings.Contains(msg, "hotkey") || strings.Contains(msg, "shortcut"):
		return NewIssue(IssueHotkeyUnavailable)
	case strings.Contains(msg, "ptt blocked") || strings.Contains(msg, "push-to-talk blocked"):
		return NewIssue(IssueSessionNotStarted)
	case strings.Contains(msg, "budget") || strings.Contains(msg, "hard limit"):
		return NewIssue(IssueBudgetHardLimitReached)
	case strings.Contains(msg, "turn already in progress") || strings.Contains(msg, "reauth in progress") ||
		strings.Contains(msg, "reauthorization in progress") || strings.Contains(msg, "lifecycle transition"):
		return Issue{
			Code:       IssueReauthorizationRequired,
			Severity:   IssueSeverityInfo,
			TitleZH:    "上一轮仍在处理中，请稍候或先点击打断",
			TitleEN:    "Previous Turn Still Running — Wait or Pause First",
			SummaryZH:  "当前回答或配置切换正在进行中，请稍等片刻或先点击「打断」再发送新提问。",
			SummaryEN:  "The current reply or settings transition is still in progress. Wait a moment or click Pause before sending a new prompt.",
			Actions:    []IssueAction{makeAction(ActionDismiss, true)},
			OccurredAt: time.Now(),
		}
	case strings.Contains(msg, "changed during capture") ||
		strings.Contains(msg, "topology or active window changed") ||
		strings.Contains(msg, "display topology changed"):
		return NewIssue(IssueCaptureTransientBusy)
	case strings.Contains(msg, "no active tutor session") ||
		strings.Contains(msg, "session: not active") ||
		strings.Contains(msg, "session not active") ||
		strings.Contains(msg, "session is not active") ||
		strings.Contains(msg, "provider is closed") ||
		strings.Contains(msg, "provider is not connected") ||
		strings.Contains(msg, "provider is single-use"):
		return NewIssue(IssueSessionNotStarted)
	case errors.Is(err, context.DeadlineExceeded):
		return NewIssue(IssueNetworkDisconnected)
	default:
		return NewIssue(IssueNetworkDisconnected)
	}
}
