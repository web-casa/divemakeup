import type { SiteLocale } from './site-locales';
import {
  latestVersion,
  msStoreProductId,
  policyLastUpdated,
  supportEmail,
} from './shared';

export interface ByokProviderRow {
  provider: string;
  models: string;
  endpoint: string;
  dataSent: string;
  consentNote: string;
}

export interface LocalEngineItem {
  name: string;
  address: string;
  detail: string;
}

export interface PrivacyPolicyCopy {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  title: string;
  subtitle: string;
  localeNotice?: string;
  toc: {
    id: string;
    label: string;
  }[];
  summaryCards: {
    label: string;
    title: string;
    body: string;
  }[];
  sections: {
    zeroTelemetry: {
      heading: string;
      intro: string;
      bullets: string[];
    };
    byok: {
      heading: string;
      intro: string;
      consentCalloutTitle: string;
      consentCalloutBody: string;
      columns: {
        provider: string;
        models: string;
        endpoint: string;
        dataSent: string;
        consent: string;
      };
      providers: ByokProviderRow[];
    };
    localMode: {
      heading: string;
      intro: string;
      zeroCloudCallout: string;
      engines: LocalEngineItem[];
    };
    localStorage: {
      heading: string;
      intro: string;
      storageItems: {
        title: string;
        badge: string;
        body: string;
      }[];
      hardFloorTitle: string;
      hardFloorIntro: string;
      hardFloorBullets: string[];
      deletionTitle: string;
      deletionBody: string;
    };
    stores: {
      heading: string;
      intro: string;
      macAppStore: {
        badge: string;
        title: string;
        bullets: string[];
      };
      microsoftStore: {
        badge: string;
        title: string;
        bullets: string[];
      };
    };
    contact: {
      heading: string;
      intro: string;
      emailLabel: string;
      githubLabel: string;
      securityLabel: string;
      supportLinkLabel: string;
      effectiveNote: string;
    };
  };
}

const EN_POLICY: PrivacyPolicyCopy = {
  metaTitle: 'Privacy Policy — Dive Makeup',
  metaDescription:
    'Dive Makeup collects zero developer telemetry and operates zero cloud servers. Review our BYOK third-party AI provider disclosures, 100% Local Private Mode, local-only storage, and Mac App Store / Microsoft Store compliance details.',
  badge: 'Privacy & Data Governance',
  title: 'Privacy Policy',
  subtitle:
    'Dive Makeup is built around local-first architecture, zero developer telemetry, explicit per-provider BYOK consent, and non-disableable privacy hard floors.',
  toc: [
    { id: 'zero-telemetry', label: 'Zero Telemetry' },
    { id: 'byok-providers', label: 'BYOK Data Flows' },
    { id: 'local-private-mode', label: '100% Local Mode' },
    { id: 'local-storage', label: 'Local Storage & Floors' },
    { id: 'store-disclosures', label: 'App Store & MS Store' },
    { id: 'contact', label: 'Contact & Updates' },
  ],
  summaryCards: [
    {
      label: 'Developer Servers',
      title: 'Zero cloud relay & zero telemetry',
      body: 'Dive Makeup developers operate no backend servers, collect no analytics or crash reports, and never receive your screen frames, voice audio, prompts, or API keys.',
    },
    {
      label: 'BYOK Cloud AI',
      title: 'Direct connection, explicit consent',
      body: 'Screen frames, optional microphone audio, or text prompts leave your device ONLY when you configure a provider, grant explicit per-provider consent, and start an active session.',
    },
    {
      label: '100% Local Private Mode',
      title: 'Loopback 127.0.0.1 — zero cloud traffic',
      body: 'Run embedded llama-server, Ollama, LM Studio, AMD Lemonade, or Apple Silicon oMLX strictly over 127.0.0.1 loopback so zero screen or audio bytes leave your machine.',
    },
  ],
  sections: {
    zeroTelemetry: {
      heading: '1. Zero Developer Telemetry, Analytics, or Cloud Servers',
      intro:
        'We do not collect, store, sell, or share any personal information. Both the Dive Makeup desktop application and the dive.makeup documentation website are engineered so the developers never sit in the path of your data.',
      bullets: [
        'No developer-hosted cloud relay, proxy, account system, or remote database exists for Dive Makeup.',
        'No usage analytics, behavioral tracking, advertising identifiers, or third-party tracking SDKs are bundled in the desktop binaries or on https://dive.makeup.',
        'No automatic crash-dump or telemetry uploads occur. Diagnostic bundles (--doctor) are generated strictly locally and are shared only if you manually attach redacted output to a support report.',
        'The website https://dive.makeup is a static site with zero tracking cookies and zero cross-site advertising scripts.',
        'Optional user-initiated visits to the in-app Community Skills Catalog (https://dive.makeup/skills/v1/) send zero cookies, telemetry, screen content, or account identifiers; standard HTTPS GET metadata (IP address and requested static skill path) is processed by Cloudflare Pages.',
      ],
    },
    byok: {
      heading: '2. Bring Your Own Key (BYOK) Third-Party AI Providers',
      intro:
        'Dive Makeup supports direct Bring-Your-Own-Key (BYOK) connections to third-party AI providers that you choose. Network traffic flows directly over TLS (HTTPS / WSS) from your device to the provider you configure—never through Dive Makeup developers.',
      consentCalloutTitle: 'Explicit Per-Provider Consent, Session-Only Transmission & Instant Revocation',
      consentCalloutBody:
        'Data is sent ONLY when you explicitly initiate an active session (or trigger an explicit connection check). Before transmitting any screen capture, optional microphone audio, or text prompt to a third-party cloud provider, Dive Makeup prompts you for explicit per-provider consent. You can revoke consent, delete any stored API key, stop an active session in <15ms, or switch to 100% Local Private Mode at any time in Control Center → Privacy & Models. Each third-party provider processes requests under its own API terms and privacy policy.',
      columns: {
        provider: 'AI Provider',
        models: 'Typical Role / Models',
        endpoint: 'Direct API Endpoint',
        dataSent: 'Data Sent (Active Session Only)',
        consent: 'User Control & Consent',
      },
      providers: [
        {
          provider: 'Alibaba DashScope (Qwen)',
          models: 'Qwen3.8-Omni-Flash-Realtime, Qwen4-Max, Qwen3-VL-Plus',
          endpoint: 'dashscope.aliyuncs.com / dashscope-intl.aliyuncs.com',
          dataSent: 'Authorized display frames, optional PTT mic audio, text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'Google Gemini',
          models: 'Gemini 4 Live, Gemini 3.8 Flash, gemini-decision-2',
          endpoint: 'generativelanguage.googleapis.com',
          dataSent: 'Authorized display frames, optional PTT mic audio, text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'OpenAI',
          models: 'gpt-realtime-2.1, gpt-6.3-astra, gpt-6.2-sol, gpt-6-luna, gpt-transcribe (store: false on Responses API)',
          endpoint: 'api.openai.com',
          dataSent: 'Authorized display frames, optional PTT mic audio, text prompts (store: false set on Responses API)',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'Volcengine Doubao',
          models: 'Doubao-Seed-Realtime-1.0, Ark vision/chat',
          endpoint: 'openspeech.bytedance.com / ark.*.volces.com',
          dataSent: 'Authorized display frames, optional PTT mic audio, text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'DeepSeek',
          models: 'deepseek-flash (native multimodal vision), deepseek-v4-pro (text-only reasoning)',
          endpoint: 'api.deepseek.com',
          dataSent: 'Authorized display frames (when using deepseek-flash vision) & sanitized UI context / text prompts (no raw mic audio)',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'Anthropic',
          models: 'claude-sonnet-5-6, claude-opus-5-6',
          endpoint: 'api.anthropic.com',
          dataSent: 'Authorized display frames (when vision enabled) & text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'OpenRouter',
          models: 'Unified multi-model OpenAI-compatible routing',
          endpoint: 'openrouter.ai',
          dataSent: 'Authorized display frames (for vision models) & text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'OpenCode Go',
          models: 'Multi-model OpenAI-compatible routing (deepseek-v4.1-flash, glm-5.4, glm-5.3-flash, kimi-k3.2-flash, kimi-k3.1-pro, kimi-k3.1-pro-fast, minimax-m4, qwen4-max, qwen3.8-flash)',
          endpoint: 'opencode.ai / api.opencode.ai',
          dataSent: 'Authorized display frames (for vision models) & text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'MOSS Platform',
          models: 'Nex-N2.6, MOSS-Transcribe-Diarize-Pro, MOSS-TTS-2.0-Flash-Preview',
          endpoint: 'api.mosi.cn',
          dataSent: 'Authorized display frames, optional PTT mic audio, text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'Zhipu BigModel (GLM)',
          models: 'glm-5.4, glm-5.3-flash, glm-5v-turbo',
          endpoint: 'open.bigmodel.cn',
          dataSent: 'Authorized display frames (for vision models) & text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'ModelScope',
          models: 'Qwen/Qwen3-VL-8B-Instruct / 32B-Instruct',
          endpoint: 'api-inference.modelscope.cn',
          dataSent: 'Authorized display frames (for vision models) & text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'Vercel AI Gateway',
          models: 'gpt-6.3-astra, gpt-6.2-sol, claude-sonnet-5-6',
          endpoint: 'ai-gateway.vercel.sh',
          dataSent: 'Authorized display frames (for vision models) & text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'Groq',
          models: 'Low-latency vision / L1–L3 text inference',
          endpoint: 'api.groq.com',
          dataSent: 'Authorized display frames (for vision models) & text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'SiliconFlow',
          models: 'Hosted open-weight vision & reasoning models',
          endpoint: 'api.siliconflow.cn / api.siliconflow.com',
          dataSent: 'Authorized display frames (for vision models) & text prompts',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'Cloudflare Workers AI / Clef',
          models: 'clef-flash L1 low-latency decision triage',
          endpoint: 'api.cloudflare.com',
          dataSent: 'Compact authorized display crop or sanitized UI summary & text prompt',
          consentNote: 'Explicit per-provider consent; revocable anytime',
        },
        {
          provider: 'User-Configured Custom Endpoints',
          models: 'Self-hosted or enterprise OpenAI-compatible APIs',
          endpoint: 'Exact Base URL configured by the user',
          dataSent: 'Authorized display frames, optional audio/text according to selected role',
          consentNote: 'Explicit per-endpoint consent; revocable anytime',
        },
      ],
    },
    localMode: {
      heading: '3. 100% Local Private Mode (Zero Cloud Transmission)',
      intro:
        'If you prefer that zero screen frames, microphone audio, or text prompts ever leave your device, select the Local Private profile. All inference traffic stays strictly on local loopback (127.0.0.1 / localhost).',
      zeroCloudCallout:
        'In 100% Local Private Mode—and in all three built-in offline Practice Sandboxes—Dive Makeup transmits zero session data to any external server.',
      engines: [
        {
          name: 'Embedded Managed llama-server',
          address: '127.0.0.1 (managed loopback port)',
          detail:
            'Built-in Thin (on-demand GGUF) or Bundled local inference runtime supporting Qwen3-VL, Gemma 4, and other local GGUF vision models.',
        },
        {
          name: 'Ollama',
          address: 'http://127.0.0.1:11434',
          detail:
            'Auto-discovered local Ollama daemon on loopback port 11434 for private vision and text guidance.',
        },
        {
          name: 'LM Studio',
          address: 'http://127.0.0.1:1234',
          detail:
            'Connects to LM Studio’s local OpenAI-compatible loopback server on port 1234.',
        },
        {
          name: 'AMD Lemonade Server',
          address: 'http://127.0.0.1:13305',
          detail:
            'Native local loopback integration on port 13305 for AMD Ryzen CPU, GPU, and NPU acceleration.',
        },
        {
          name: 'Apple Silicon oMLX',
          address: 'http://127.0.0.1:8000 (or custom loopback port)',
          detail:
            'Native Apple Silicon MLX local inference server on port 8000 or your custom local port.',
        },
      ],
    },
    localStorage: {
      heading: '4. Local-Only Storage, Hard Privacy Floors & One-Click Deletion',
      intro:
        'All persistent configuration, credentials, and optional session replay artifacts stay exclusively on your local machine under your operating-system user profile.',
      storageItems: [
        {
          title: 'OS Keychain / Credential Manager',
          badge: 'Secrets Only',
          body: 'All third-party API keys are stored exclusively in macOS Keychain, Windows Credential Manager, or Linux Secret Service. Keys are never written in plaintext to config.json, audit logs, or diagnostic exports.',
        },
        {
          title: 'Local config.json',
          badge: 'Preferences',
          body: 'Stores non-secret settings such as UI language, selected authorized display, model routing preferences, custom blocked-window keywords, and daily budget guardrails inside your local app configuration folder.',
        },
        {
          title: 'Optional Local SQLite WAL',
          badge: 'Sanitized Replay',
          body: 'When replay/audit history is enabled, sanitized step records and redacted reason codes are stored locally in an on-device SQLite WAL database—never raw credentials, approval nonces, or unredacted sensitive window titles.',
        },
      ],
      hardFloorTitle: 'Non-Disableable Privacy Hard Floors & Own-Window Exclusion',
      hardFloorIntro:
        'Privacy protection is enforced as a fail-closed runtime invariant, not a best-effort toggle:',
      hardFloorBullets: [
        'Automatic capture & audio pause whenever OS Secure Input (SecureInput), password managers (1Password, Bitwarden, KeePass/KeePassXC, LastPass, Dashlane, NordPass, Proton Pass, Enpass, Apple Passwords, Keychain Access), or 8-locale OS lock/authentication/UAC/Polkit prompts (SecurityAgent, LocalAuthentication, loginwindow, ScreenSaverEngine, consent.exe, LogonUI, LockApp, CredentialUI, system-anchored Polkit) are active.',
        'Explicit display authorization: capture starts in fail-closed ShareDisabled mode, defaults to one pinned display (or a single app PID in Private Mode), and physically crops out unapproved monitors before encoding.',
        'Permanent own-window capture exclusion via SCContentFilter (macOS), WDA_EXCLUDEFROMCAPTURE (Windows), and Portal/X11 exclusion (Linux) backed by automated self-pollution checks.',
        'Audit logs emit only fixed redacted reason codes, apply zero-regex full-string home-path redaction (RedactUserHomePath), and never print API keys, session secrets, passwords, approval nonces, or raw screenshots/audio.',
        'Direct-build CLI Subscription Bridges (disabled and hidden in Mac App Store / Microsoft Store builds) invoke only user-installed local CLI tools via read-only verified probes with zero HTTPS API fallback and zero developer relay.',
      ],
      deletionTitle: 'One-Click Local Data Deletion & Complete Removal',
      deletionBody:
        'You can clear local session history, replay records, caches, or provider keys at any time with one click from Control Center → Privacy & Data (routed via user-confirmed scoped cleanup, MsgDataClear). Uninstalling Dive Makeup and removing your local app configuration directory plus Keychain entries erases 100% of local state.',
    },
    stores: {
      heading: '5. App Store & Microsoft Store Compliance Disclosures',
      intro:
        `Dive Makeup v${latestVersion} is distributed under the Apache License 2.0 (Apache-2.0, OSI-approved Open Source) with transparent platform-specific permission boundaries:`,
      macAppStore: {
        badge: 'macOS 14+ · App Sandbox',
        title: 'Mac App Store Edition (M1 Read-Only Sandbox)',
        bullets: [
          'Runs inside Apple’s App Sandbox in strict M1 Read-Only Tutor mode.',
          'Requests ONLY Screen Recording (when live screen observation is started; not required for the 3 offline Practice Sandboxes) and optional Microphone access (for Push-to-Talk voice).',
          'Does NOT request Accessibility, Input Monitoring, or Apple Events permissions, and compiles zero OS write / input-injection packages into the UI binary (verified by compile-time CI AST gates).',
          'Enforces explicit per-provider third-party AI consent before sending any frame, audio, or prompt to a BYOK cloud endpoint.',
        ],
      },
      microsoftStore: {
        badge: `Windows 10/11 · Store ID ${msStoreProductId}`,
        title: `Microsoft Store Edition (${msStoreProductId}, runFullTrust MSIX)`,
        bullets: [
          `Published on the Microsoft Store under Store Product ID ${msStoreProductId} as a packaged MSIX desktop application (runFullTrust capability required for native Direct3D 11 / DXGI desktop observation and local loopback companion integration).`,
          'Launches in standard Medium-integrity M1 Read-Only mode with zero OS input injection linked into the default UI binary.',
          'Strictly respects Windows UIPI (User Interface Privilege Isolation) and automatically pauses capture on UAC prompts, LockApp, LogonUI, and CredentialUI.',
          'All secrets remain inside Windows Credential Manager; zero telemetry is collected by the publisher.',
        ],
      },
    },
    contact: {
      heading: '6. Contact, Privacy Requests & Policy Updates',
      intro:
        'Because Dive Makeup collects no personal data on developer servers, there is no remote profile to access, export, or delete. If you have privacy questions, store compliance inquiries, or security concerns, reach us directly:',
      emailLabel: 'Privacy & Store Compliance Email',
      githubLabel: 'Public Support & Issue Tracker',
      securityLabel: 'Private Security Vulnerability Disclosure',
      supportLinkLabel: 'Visit the Support & Troubleshooting Center',
      effectiveNote: `Effective & last updated: ${policyLastUpdated} (Dive Makeup v${latestVersion}, Apache-2.0). Material changes to this Privacy Policy will be published on this URL with an updated revision date and tracked in our public Git history.`,
    },
  },
};

const ZH_POLICY: PrivacyPolicyCopy = {
  metaTitle: '隐私政策 — Dive Makeup',
  metaDescription:
    'Dive Makeup 零开发者遥测、零统计追踪、零开发者云端服务器。完整披露全部 16 家 BYOK 第三方 AI 服务商数据流向、100% 纯本地回环模式、本地存储与一键清除，以及 Mac App Store 与 Microsoft Store 合规说明。',
  badge: '隐私与数据治理',
  title: '隐私政策',
  subtitle:
    'Dive Makeup 坚持本地优先、零开发者遥测、逐服务商显式同意（BYOK）与不可关闭的隐私硬底线设计。',
  toc: [
    { id: 'zero-telemetry', label: '零遥测与零云端' },
    { id: 'byok-providers', label: 'BYOK 服务商数据流' },
    { id: 'local-private-mode', label: '100% 纯本地模式' },
    { id: 'local-storage', label: '本地存储与硬底线' },
    { id: 'store-disclosures', label: '应用商店合规说明' },
    { id: 'contact', label: '联系方式与更新' },
  ],
  summaryCards: [
    {
      label: '开发者服务器',
      title: '零云端中转、零遥测统计',
      body: 'Dive Makeup 开发者不运营任何后台中转服务器，不收集任何使用统计、广告标识或崩溃遥测，也绝不会接触你的屏幕画面、语音或 API 密钥。',
    },
    {
      label: 'BYOK 第三方云模型',
      title: '本机直连，逐服务商显式同意',
      body: '屏幕画面、可选麦克风语音或文本提示词仅在你主动配置服务商、明确授予该服务商同意并主动发起会话后才由本机直连发送，随时可撤销。',
    },
    {
      label: '100% 本地隐私模式',
      title: '纯 127.0.0.1 回环，零外网传输',
      body: '使用内置 llama-server、Ollama、LM Studio、AMD Lemonade 或 Apple Silicon oMLX 时，全部推理流量严格留在 127.0.0.1 本机回环，零云端传输。',
    },
  ],
  sections: {
    zeroTelemetry: {
      heading: '1. 零开发者遥测、零统计追踪、零开发者云端服务器',
      intro:
        '我们不收集、不存储、不出售也不共享任何个人数据。无论是 Dive Makeup 桌面客户端还是 https://dive.makeup 官网，都在架构上确保开发者绝不位于你的数据链路中。',
      bullets: [
        '不存在任何由开发者托管的云端代理服务器、中转服务、账号系统或远程数据库。',
        '桌面端二进制与 https://dive.makeup 官网均不包含任何第三方统计 SDK、行为追踪脚本、广告标识符或跨站追踪 Cookie。',
        '不会在后台自动上传崩溃日志或遥测报告。诊断信息（--doctor）仅在本地生成，只有在你手动脱敏并附加到公开工单或邮件时才会对外提供。',
        '所有源码以 Apache License 2.0（Apache-2.0，OSI 认证开源）公开在 GitHub，任何人均可审计网络请求路径与编译期隔离门禁。',
        '当用户主动在应用内访问可选的社区技能目录（https://dive.makeup/skills/v1/）时，客户端不发送任何 Cookie、遥测、屏幕内容或账号标识；仅由 Cloudflare Pages 处理标准 HTTPS GET 元数据（IP 地址与所请求的静态技能路径）。',
      ],
    },
    byok: {
      heading: '2. 自带密钥（BYOK）第三方 AI 服务商数据流向披露',
      intro:
        'Dive Makeup 支持你自由选择并接入以下 16 类第三方 AI 服务商（自带 API Key）。所有请求均通过加密连接（HTTPS / WSS）从你的本机直接发送至你配置的服务商接口，绝不经过 Dive Makeup 开发者服务器。',
      consentCalloutTitle: '逐服务商显式同意、仅主动会话发送、随时一键撤回',
      consentCalloutBody:
        'Dive Makeup 仅在你主动发起实时会话（或主动点击连通性测试）时才向外发送数据；静默待机或运行内置离线练习沙盒时零外发。向任何第三方云端服务商传输屏幕截图、可选麦克风音频或文本指令前，应用会要求你针对该服务商给予显式同意（符合 Apple App Store 5.1.1(i) / 5.1.2(i) 及 Microsoft Store 透明披露规范）。你可随时在「控制中心 → 隐私与模型」中撤回同意、删除密钥、在 <15ms 内急停会话，或切换为 100% 本地隐私模式。第三方服务商对数据的处理受其各自 API 隐私条款约束。',
      columns: {
        provider: '第三方 AI 服务商',
        models: '典型模型与角色',
        endpoint: '直连目标域名',
        dataSent: '仅主动会话时发送的数据',
        consent: '用户授权与撤回',
      },
      providers: [
        {
          provider: '阿里云百炼 DashScope（通义千问 Qwen）',
          models: 'Qwen3.8-Omni-Flash-Realtime、Qwen4-Max、Qwen3-VL-Plus',
          endpoint: 'dashscope.aliyuncs.com / dashscope-intl.aliyuncs.com',
          dataSent: '已授权屏幕画面帧、可选按住说话麦克风音频、文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'Google Gemini',
          models: 'Gemini 4 Live、Gemini 3.8 Flash、gemini-decision-2',
          endpoint: 'generativelanguage.googleapis.com',
          dataSent: '已授权屏幕画面帧、可选按住说话麦克风音频、文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'OpenAI',
          models: 'gpt-realtime-2.1、gpt-6.3-astra、gpt-6.2-sol、gpt-6-luna、gpt-transcribe（Responses API 默认强制 store: false）',
          endpoint: 'api.openai.com',
          dataSent: '已授权屏幕画面帧、可选按住说话麦克风音频、文字指令（Responses API 默认关闭服务端持久化 store: false）',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: '火山引擎豆包（Volcengine Doubao）',
          models: 'Doubao-Seed-Realtime-1.0、方舟多模态/对话模型',
          endpoint: 'openspeech.bytedance.com / ark.*.volces.com',
          dataSent: '已授权屏幕画面帧、可选按住说话麦克风音频、文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'DeepSeek',
          models: 'deepseek-flash（原生多模态视觉）、deepseek-v4-pro（纯文本深度推理）',
          endpoint: 'api.deepseek.com',
          dataSent: '使用 deepseek-flash 视觉模型时发送已授权屏幕画面帧，以及脱敏后的界面上下文与文字指令（不发送原始麦克风音频）',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'Anthropic',
          models: 'claude-sonnet-5-6、claude-opus-5-6',
          endpoint: 'api.anthropic.com',
          dataSent: '开启视觉时发送已授权屏幕画面帧，以及用户文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'OpenRouter',
          models: '统一 OpenAI 兼容多模型路由',
          endpoint: 'openrouter.ai',
          dataSent: '选用视觉模型时发送已授权屏幕画面帧，以及用户文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'OpenCode Go',
          models: '多模型 OpenAI 兼容路由（deepseek-v4.1-flash、glm-5.4、glm-5.3-flash、kimi-k3.2-flash、kimi-k3.1-pro、kimi-k3.1-pro-fast、minimax-m4、qwen4-max、qwen3.8-flash）',
          endpoint: 'opencode.ai / api.opencode.ai',
          dataSent: '选用视觉模型时发送已授权屏幕画面帧，以及用户文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'MOSS Platform',
          models: 'Nex-N2.6、MOSS-Transcribe-Diarize-Pro、MOSS-TTS-2.0-Flash-Preview',
          endpoint: 'api.mosi.cn',
          dataSent: '已授权屏幕画面帧、可选按住说话麦克风音频、文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'Zhipu BigModel（智谱 GLM）',
          models: 'glm-5.4、glm-5.3-flash、glm-5v-turbo',
          endpoint: 'open.bigmodel.cn',
          dataSent: '选用视觉模型时发送已授权屏幕画面帧，以及用户文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'ModelScope（魔搭）',
          models: 'Qwen/Qwen3-VL-8B-Instruct / 32B-Instruct',
          endpoint: 'api-inference.modelscope.cn',
          dataSent: '选用视觉模型时发送已授权屏幕画面帧，以及用户文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'Vercel AI Gateway',
          models: 'gpt-6.3-astra、gpt-6.2-sol、claude-sonnet-5-6',
          endpoint: 'ai-gateway.vercel.sh',
          dataSent: '选用视觉模型时发送已授权屏幕画面帧，以及用户文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'Groq',
          models: '超低延迟视觉与 L1–L3 文本推理',
          endpoint: 'api.groq.com',
          dataSent: '选用视觉模型时发送已授权屏幕画面帧，以及用户文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: '硅基流动（SiliconFlow）',
          models: '托管开源视觉与推理模型',
          endpoint: 'api.siliconflow.cn / api.siliconflow.com',
          dataSent: '选用视觉模型时发送已授权屏幕画面帧，以及用户文字指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: 'Cloudflare Workers AI / Clef',
          models: 'clef-flash L1 低延迟决策分流',
          endpoint: 'api.cloudflare.com',
          dataSent: '已授权屏幕局部裁剪帧或脱敏界面摘要与文本指令',
          consentNote: '逐服务商显式同意，随时可撤回',
        },
        {
          provider: '用户自定义端点（Custom Endpoints）',
          models: '私有化部署或企业内部 OpenAI 兼容 / 自定义模型接口',
          endpoint: '用户显式填写的精确 Base URL',
          dataSent: '按所分配角色发送已授权屏幕画面帧及可选音频/文本指令',
          consentNote: '逐自定义端点显式同意，随时可撤回',
        },
      ],
    },
    localMode: {
      heading: '3. 100% 本地隐私模式（零云端传输）',
      intro:
        '如果你希望任何屏幕画面、麦克风语音与文字提示词都绝对不离开本机，请切换至「纯本地隐私」配置。全部模型推理流量仅通过 127.0.0.1 本机回环接口通信。',
      zeroCloudCallout:
        '在 100% 本地隐私模式及内置的 3 套零密钥离线练习沙盒下，Dive Makeup 不会向任何外部服务器发送任何会话数据。',
      engines: [
        {
          name: '内置受控 llama-server',
          address: '127.0.0.1（受控本机回环端口）',
          detail:
            '支持 Thin（按需下载）与 Bundled（预置模型）模式，本机运行 Qwen3-VL、Gemma 4 等 GGUF 视觉模型。',
        },
        {
          name: 'Ollama',
          address: 'http://127.0.0.1:11434',
          detail: '自动发现本机 11434 端口上的 Ollama 服务，提供零外网视觉与文本引导。',
        },
        {
          name: 'LM Studio',
          address: 'http://127.0.0.1:1234',
          detail: '直连 LM Studio 本机 1234 端口的 OpenAI 兼容本地服务。',
        },
        {
          name: 'AMD Lemonade Server',
          address: 'http://127.0.0.1:13305',
          detail: '原生支持 13305 端口，充分调用 AMD Ryzen CPU / GPU / NPU 本地推理。',
        },
        {
          name: 'Apple Silicon oMLX',
          address: 'http://127.0.0.1:8000（或自定义本机端口）',
          detail: '针对 Apple Silicon 优化的 MLX 本地推理服务，默认 8000 端口并支持自定义本机回环端口。',
        },
      ],
    },
    localStorage: {
      heading: '4. 纯本地存储、不可关闭的隐私硬底线与一键清除',
      intro:
        '所有配置、凭据与可选回放记录仅存储在你当前操作系统用户目录下的本机空间内，完全由你掌控。',
      storageItems: [
        {
          title: '系统钥匙串 / 凭据管理器',
          badge: '仅存密钥',
          body: '全部 API Key 仅加密保存在 macOS Keychain、Windows 凭据管理器或 Linux Secret Service 中，绝不以明文写入 config.json、审计日志或诊断导出。',
        },
        {
          title: '本地 config.json',
          badge: '偏好配置',
          body: '仅保存非敏感偏好设置（界面语言、已授权显示器 ID、模型分工路由、自定义屏蔽关键词、每日费用预算上限等），存放于本机应用配置目录。',
        },
        {
          title: '可选本地 SQLite WAL',
          badge: '脱敏回放',
          body: '开启会话回放或审计时，仅将脱敏后的步骤记录与固定脱敏原因码保存在本地 SQLite WAL 数据库中，绝不记录密码、密钥、审批随机数或敏感窗口标题原文。',
        },
      ],
      hardFloorTitle: '不可关闭的隐私硬底线与自身窗口排除',
      hardFloorIntro: '隐私边界以“故障关闭（Fail-Closed）”不变量形式在运行时强制执行，正式版不提供绕过开关：',
      hardFloorBullets: [
        '自动硬暂停采集与音频传输：一旦检测到系统安全输入（SecureInput）、密码管理器（1Password、Bitwarden、KeePass/KeePassXC、LastPass、Dashlane、NordPass、Proton Pass、Enpass、Apple 密码、钥匙串访问）或 8 语言系统锁屏/认证/UAC/系统锚定 Polkit 界面（SecurityAgent、LocalAuthentication、loginwindow、ScreenSaverEngine、consent.exe、LogonUI、LockApp、CredentialUI），采集立即停止。',
        '显式屏幕授权：采集零值为 ShareDisabled（默认关闭）；默认仅锁定单块主屏（Private Mode 下可进一步锁死至单一应用 PID），未授权副屏在编码前物理裁剪排除。',
        '永久排除自身窗口：在 macOS 通过 SCContentFilter、Windows 通过 WDA_EXCLUDEFROMCAPTURE、Linux 通过 Portal/X11 将悬浮条与白板从采集中彻底排除，并配自污染自动检测。',
        '零敏感信息泄露：审计日志与错误诊断仅输出固定脱敏原因码，启用无正则全串主目录路径脱敏（RedactUserHomePath），永不打印 API Key、会话令牌、密码、审批 Nonce 或原始截图/音频。',
        '只读订阅 CLI 桥接边界：官网 Direct 构建提供的只读订阅 CLI 桥接仅调用用户本机已安装的 CLI 工具并执行只读校验探针，零 HTTPS API 静默回退、零开发者中转；Mac App Store / Microsoft Store 商店版默认隐藏并禁用。',
      ],
      deletionTitle: '一键数据清除与彻底卸载',
      deletionBody:
        '你可随时在「控制中心 → 隐私与数据」中一键清除本地历史记录、回放时间轴、缓存或已保存的服务商密钥（经由用户确认的作用域清理指令 MsgDataClear 执行）。卸载应用并删除本机配置目录及系统钥匙串条目即可 100% 清除所有本地残留数据。',
    },
    stores: {
      heading: '5. Mac App Store 与 Microsoft Store 平台合规说明',
      intro: `Dive Makeup v${latestVersion} 以 Apache-2.0（OSI 认证开源）发布，在各官方应用商店严格遵循最小权限边界：`,
      macAppStore: {
        badge: 'macOS 14+ · App Sandbox',
        title: 'Mac App Store 版（M1 只读沙盒模式）',
        bullets: [
          '严格运行于 Apple App Sandbox 沙盒环境中，仅提供 M1 只读教学模式。',
          '仅申请「屏幕录制」（开启实时看屏时需要；使用 3 套内置离线沙盒无需此权限）与可选「麦克风」（用于按住说话语音输入）。',
          '绝不申请辅助功能（Accessibility）、输入监控（Input Monitoring）或 Apple Events 权限，UI 二进制在编译期经 AST 门禁完全不链接任何系统写入包。',
          '在向任何 BYOK 第三方云端 AI 发送屏幕画面、音频或文本前，均要求用户逐服务商明确授权同意。',
        ],
      },
      microsoftStore: {
        badge: `Windows 10/11 · 商店 ID ${msStoreProductId}`,
        title: `Microsoft Store 版（${msStoreProductId}，runFullTrust MSIX 桌面应用）`,
        bullets: [
          `通过 Microsoft Store 商店产品 ID ${msStoreProductId} 以官方 MSIX 桌面应用包分发（声明 runFullTrust 权限用于原生 Direct3D 11 / DXGI 桌面画面采集与本机回环推理引擎协作）。`,
          '默认以标准中完整性（Medium Integrity）的 M1 只读模式启动，默认 UI 二进制不链接任何系统键鼠写入包。',
          '严格遵守 Windows UIPI 权限隔离，遇 UAC 提权窗、LockApp、LogonUI、CredentialUI 自动暂停并安全失败关闭。',
          '全部 API 密钥仅存于 Windows 凭据管理器，开发者不收集任何遥测数据。',
        ],
      },
    },
    contact: {
      heading: '6. 联系方式、隐私咨询与政策修订',
      intro:
        '由于 Dive Makeup 不在开发者服务器上收集或存储任何个人数据，因此不存在需要导出或删除的云端档案。如有任何隐私问题、应用商店合规核查或安全反馈，请通过以下官方渠道联系我们：',
      emailLabel: '隐私与商店合规联系邮箱',
      githubLabel: '官方 GitHub Issues 支持渠道',
      securityLabel: '安全漏洞私密披露通道',
      supportLinkLabel: '前往技术支持与故障排查中心',
      effectiveNote: `生效与最后更新日期：${policyLastUpdated}（对应 Dive Makeup v${latestVersion}，Apache-2.0）。若本隐私政策发生实质性变更，我们将在此固定链接发布更新版本并注明修订日期，同时保留公开 Git 变更记录。`,
    },
  },
};

const ZH_TW_POLICY: PrivacyPolicyCopy = {
  ...ZH_POLICY,
  metaTitle: '隱私政策 — Dive Makeup',
  metaDescription:
    'Dive Makeup 零開發者遙測、零統計追蹤、零開發者雲端伺服器。完整揭露 16 家 BYOK 第三方 AI 供應商資料流向、100% 純本地回環模式、本地儲存與一鍵清除，以及 Mac App Store 與 Microsoft Store 合規說明。',
  badge: '隱私與資料治理',
  title: '隱私政策',
  subtitle:
    'Dive Makeup 堅持本地優先、零開發者遙測、逐供應商明示同意（BYOK）與不可關閉的隱私硬底線設計。',
  localeNotice:
    '本頁核心承諾與條款以正體中文呈現；下方完整 BYOK 供應商明細與合規參考條文與簡體中文 / 英文正式版本保持一致。',
  toc: [
    { id: 'zero-telemetry', label: '零遙測與零雲端' },
    { id: 'byok-providers', label: 'BYOK 供應商資料流' },
    { id: 'local-private-mode', label: '100% 純本地模式' },
    { id: 'local-storage', label: '本地儲存與硬底線' },
    { id: 'store-disclosures', label: '應用商店合規說明' },
    { id: 'contact', label: '聯絡方式與更新' },
  ],
  summaryCards: [
    {
      label: '開發者伺服器',
      title: '零雲端中轉、零遙測統計',
      body: 'Dive Makeup 開發者不營運任何後端中轉伺服器，不收集任何使用統計、廣告識別碼或當機遙測，也絕不接觸你的螢幕畫面、語音或 API 金鑰。',
    },
    {
      label: 'BYOK 第三方雲端模型',
      title: '本機直連，逐供應商明示同意',
      body: '螢幕畫面、可選麥克風語音或文字提示僅在你主動設定供應商、明確授予同意並啟動會話後，由本機直連傳送，隨時可撤回。',
    },
    {
      label: '100% 本地隱私模式',
      title: '純 127.0.0.1 回環，零外網傳輸',
      body: '使用內建 llama-server、Ollama、LM Studio、AMD Lemonade 或 Apple Silicon oMLX 時，所有推理流量皆留在本機 127.0.0.1 回環，零雲端傳輸。',
    },
  ],
  sections: {
    ...ZH_POLICY.sections,
    contact: {
      ...ZH_POLICY.sections.contact,
      heading: '6. 聯絡方式、隱私諮詢與政策修訂',
      emailLabel: '隱私與商店合規聯絡信箱',
      githubLabel: '官方 GitHub Issues 支援管道',
      securityLabel: '安全漏洞私密回報通道',
      supportLinkLabel: '前往技術支援與故障排除中心',
      effectiveNote: `生效與最後更新日期：${policyLastUpdated}（對應 Dive Makeup v${latestVersion}，Apache-2.0）。`,
    },
  },
};

function makeLocalizedFallbackPolicy(
  overrides: Pick<
    PrivacyPolicyCopy,
    'metaTitle' | 'metaDescription' | 'badge' | 'title' | 'subtitle' | 'localeNotice' | 'toc' | 'summaryCards'
  > & {
    headings: {
      zeroTelemetry: string;
      byok: string;
      localMode: string;
      localStorage: string;
      stores: string;
      contact: string;
    };
    supportLinkLabel: string;
  },
): PrivacyPolicyCopy {
  return {
    ...EN_POLICY,
    metaTitle: overrides.metaTitle,
    metaDescription: overrides.metaDescription,
    badge: overrides.badge,
    title: overrides.title,
    subtitle: overrides.subtitle,
    localeNotice: overrides.localeNotice,
    toc: overrides.toc,
    summaryCards: overrides.summaryCards,
    sections: {
      ...EN_POLICY.sections,
      zeroTelemetry: {
        ...EN_POLICY.sections.zeroTelemetry,
        heading: overrides.headings.zeroTelemetry,
      },
      byok: {
        ...EN_POLICY.sections.byok,
        heading: overrides.headings.byok,
      },
      localMode: {
        ...EN_POLICY.sections.localMode,
        heading: overrides.headings.localMode,
      },
      localStorage: {
        ...EN_POLICY.sections.localStorage,
        heading: overrides.headings.localStorage,
      },
      stores: {
        ...EN_POLICY.sections.stores,
        heading: overrides.headings.stores,
      },
      contact: {
        ...EN_POLICY.sections.contact,
        heading: overrides.headings.contact,
        supportLinkLabel: overrides.supportLinkLabel,
      },
    },
  };
}

export const PRIVACY_POLICY_COPY: Record<SiteLocale, PrivacyPolicyCopy> = {
  en: EN_POLICY,
  zh: ZH_POLICY,
  'zh-tw': ZH_TW_POLICY,
  ja: makeLocalizedFallbackPolicy({
    metaTitle: 'プライバシーポリシー — Dive Makeup',
    metaDescription:
      'Dive Makeup は開発者テレメトリ・分析トラッキング・開発者クラウドサーバーを一切使用しません。BYOK 外部 AI プロバイダー開示、100% ローカルモード、Mac App Store / Microsoft Store 準拠情報をご確認いただけます。',
    badge: 'プライバシーとデータガバナンス',
    title: 'プライバシーポリシー',
    subtitle:
      'Dive Makeup は開発者テレメトリゼロ、プロバイダーごとの明示的同意（BYOK）、100% ローカルループバック推論、解除不可のプライバシー保護を基本設計としています。',
    localeNotice:
      '重要な約束事項とセクション見出しは日本語で要約しています。法的およびストア審査向けの完全な詳細表（16 プロバイダー・ローカル保存仕様・ストア規定）は下の英語正本をご参照ください。',
    toc: [
      { id: 'zero-telemetry', label: 'テレメトリゼロ' },
      { id: 'byok-providers', label: 'BYOK データ送信先' },
      { id: 'local-private-mode', label: '100% ローカルモード' },
      { id: 'local-storage', label: 'ローカル保存と保護' },
      { id: 'store-disclosures', label: 'アプリストア準拠' },
      { id: 'contact', label: 'お問い合わせ' },
    ],
    summaryCards: [
      {
        label: '開発者サーバー',
        title: 'クラウド中継・テレメトリ完全ゼロ',
        body: '開発者側の中継サーバーや解析基盤は一切なく、画面キャプチャ・音声・プロンプト・API キーが開発者へ送信されることはありません。',
      },
      {
        label: 'BYOK 外部 AI',
        title: '端末から直接通信・明示的同意制',
        body: '選択した AI プロバイダーへの送信は、明示的な同意を付与しセッションを開始した間のみ行われ、いつでも撤回できます。',
      },
      {
        label: '100% ローカルプライベート',
        title: '127.0.0.1 ループバック完結',
        body: '内蔵 llama-server・Ollama・LM Studio・AMD Lemonade・Apple Silicon oMLX は 127.0.0.1 上で完結し、外部へ一切送信しません。',
      },
    ],
    headings: {
      zeroTelemetry: '1. 開発者テレメトリ・分析・クラウドサーバーゼロ',
      byok: '2. BYOK（Bring Your Own Key）サードパーティ AI プロバイダーのデータ送信',
      localMode: '3. 100% ローカルプライベートモード（クラウド送信ゼロ）',
      localStorage: '4. ローカル専用保存・解除不可のプライバシー保護・ワンクリック削除',
      stores: '5. Mac App Store & Microsoft Store コンプライアンス開示',
      contact: '6. お問い合わせ・プライバシー窓口・改定履歴',
    },
    supportLinkLabel: 'サポート＆トラブルシューティングを見る',
  }),
  de: makeLocalizedFallbackPolicy({
    metaTitle: 'Datenschutzerklärung — Dive Makeup',
    metaDescription:
      'Dive Makeup erhebt null Entwickler-Telemetrie und betreibt keine Cloud-Server. Vollständige BYOK-Anbieterübersicht, 100 % lokaler Modus und Mac App Store / Microsoft Store Angaben.',
    badge: 'Datenschutz & Datentransparenz',
    title: 'Datenschutzerklärung',
    subtitle:
      'Dive Makeup arbeitet ohne Entwickler-Telemetrie, mit expliziter Einwilligung pro BYOK-KI-Anbieter, optionalem 100 %-Lokalmodus über 127.0.0.1 und nicht deaktivierbaren Datenschutz-Schutzgrenzen.',
    localeNotice:
      'Die wichtigsten Zusagen und Kapitelüberschriften sind auf Deutsch zusammengefasst. Der verbindliche Detailtext samt vollständiger 16-Anbieter-Tabelle und Store-Hinweisen folgt direkt darunter auf Englisch.',
    toc: [
      { id: 'zero-telemetry', label: 'Keine Telemetrie' },
      { id: 'byok-providers', label: 'BYOK-Datenflüsse' },
      { id: 'local-private-mode', label: '100 % Lokalmodus' },
      { id: 'local-storage', label: 'Lokale Speicherung' },
      { id: 'store-disclosures', label: 'App Store & MS Store' },
      { id: 'contact', label: 'Kontakt & Updates' },
    ],
    summaryCards: [
      {
        label: 'Entwickler-Server',
        title: 'Null Cloud-Relay & null Telemetrie',
        body: 'Wir betreiben keine eigenen Backend-Server und erfassen weder Nutzungsanalysen noch Absturzberichte, Bildschirmbilder, Audio oder API-Schlüssel.',
      },
      {
        label: 'BYOK-Cloud-KI',
        title: 'Direktverbindung nach Einwilligung',
        body: 'Daten verlassen dein Gerät nur nach ausdrücklicher Zustimmung pro Anbieter und ausschließlich während einer aktiv gestarteten Sitzung.',
      },
      {
        label: '100 % Lokalmodus',
        title: 'Nur 127.0.0.1 Loopback',
        body: 'Mit integriertem llama-server, Ollama, LM Studio, AMD Lemonade oder Apple Silicon oMLX verlassen null Bytes dein Gerät.',
      },
    ],
    headings: {
      zeroTelemetry: '1. Keine Entwickler-Telemetrie, Analysen oder Cloud-Server',
      byok: '2. Bring Your Own Key (BYOK) — Drittanbieter-KI-Datenflüsse',
      localMode: '3. 100 % Lokaler Privatmodus (keine Cloud-Übertragung)',
      localStorage: '4. Lokale Speicherung, feste Datenschutzgrenzen & Ein-Klick-Löschung',
      stores: '5. Hinweise für Mac App Store & Microsoft Store',
      contact: '6. Kontakt, Datenschutzanfragen & Aktualisierungen',
    },
    supportLinkLabel: 'Zum Support- und Fehlerbehebungszentrum',
  }),
  ko: makeLocalizedFallbackPolicy({
    metaTitle: '개인정보 처리방침 — Dive Makeup',
    metaDescription:
      'Dive Makeup은 개발자 텔레메트리·분석 추적·개발자 클라우드 서버가 전혀 없습니다. BYOK 서드파티 AI 데이터 흐름, 100% 로컬 모드, Mac App Store 및 Microsoft Store 준수 사항을 확인하세요.',
    badge: '개인정보 및 데이터 거버넌스',
    title: '개인정보 처리방침',
    subtitle:
      'Dive Makeup은 개발자 텔레메트리 제로, 공급자별 명시적 동의(BYOK), 100% 로컬 루프백 추론 및 해제 불가능한 프라이버시 하한선을 기본 원칙으로 합니다.',
    localeNotice:
      '핵심 요약과 섹션 제목은 한국어로 제공되며, 16개 BYOK 공급자 세부 표 및 스토어 심사 기준의 원문 세부 조항은 아래 영문 본문에서 확인하실 수 있습니다.',
    toc: [
      { id: 'zero-telemetry', label: '텔레메트리 제로' },
      { id: 'byok-providers', label: 'BYOK 데이터 흐름' },
      { id: 'local-private-mode', label: '100% 로컬 모드' },
      { id: 'local-storage', label: '로컬 저장 및 보호' },
      { id: 'store-disclosures', label: '앱 스토어 준수' },
      { id: 'contact', label: '문의 및 업데이트' },
    ],
    summaryCards: [
      {
        label: '개발자 서버',
        title: '클라우드 중계·텔레메트리 제로',
        body: '개발자 서버나 분석 도구가 전혀 없으며, 화면 캡처·마이크 음성·프롬프트·API 키는 개발자에게 전송되지 않습니다.',
      },
      {
        label: 'BYOK 클라우드 AI',
        title: '기기 직접 통신 및 공급자별 명시적 동의',
        body: '사용자가 직접 공급자를 설정하고 명시적으로 동의한 뒤 세션을 시작한 동안에만 화면·음성·텍스트가 전송되며 언제든 철회할 수 있습니다.',
      },
      {
        label: '100% 로컬 프라이빗 모드',
        title: '127.0.0.1 루프백 전용 · 외부 전송 없음',
        body: '내장 llama-server, Ollama, LM Studio, AMD Lemonade, Apple Silicon oMLX 사용 시 외부 클라우드 전송이 전혀 발생하지 않습니다.',
      },
    ],
    headings: {
      zeroTelemetry: '1. 개발자 텔레메트리·분석·클라우드 서버 제로',
      byok: '2. BYOK(Bring Your Own Key) 서드파티 AI 공급자 데이터 흐름',
      localMode: '3. 100% 로컬 프라이빗 모드 (클라우드 전송 제로)',
      localStorage: '4. 로컬 전용 저장, 필수 프라이버시 하한선 및 원클릭 삭제',
      stores: '5. Mac App Store 및 Microsoft Store 규정 준수 고지',
      contact: '6. 문의처, 개인정보 요청 및 정책 개정',
    },
    supportLinkLabel: '지원 및 문제 해결 센터로 이동',
  }),
  es: makeLocalizedFallbackPolicy({
    metaTitle: 'Política de privacidad — Dive Makeup',
    metaDescription:
      'Dive Makeup no recopila telemetría del desarrollador ni opera servidores en la nube. Consulta los flujos de datos BYOK, el Modo Privado 100 % Local y los avisos de Mac App Store y Microsoft Store.',
    badge: 'Privacidad y gobernanza de datos',
    title: 'Política de privacidad',
    subtitle:
      'Dive Makeup se basa en cero telemetría del desarrollador, consentimiento explícito por proveedor BYOK, modo 100 % local en 127.0.0.1 y límites de privacidad no desactivables.',
    localeNotice:
      'Los compromisos clave y los encabezados se resumen en español. El detalle normativo completo (tabla de 16 proveedores BYOK, almacenamiento local y notas de tiendas) se presenta a continuación en inglés.',
    toc: [
      { id: 'zero-telemetry', label: 'Cero telemetría' },
      { id: 'byok-providers', label: 'Flujos BYOK' },
      { id: 'local-private-mode', label: 'Modo 100 % local' },
      { id: 'local-storage', label: 'Almacenamiento local' },
      { id: 'store-disclosures', label: 'App Store y MS Store' },
      { id: 'contact', label: 'Contacto y cambios' },
    ],
    summaryCards: [
      {
        label: 'Servidores propios',
        title: 'Cero servidores y cero telemetría',
        body: 'Los desarrolladores no operan servidores intermedios ni recopilan analíticas, capturas de pantalla, audio ni claves API.',
      },
      {
        label: 'IA en la nube BYOK',
        title: 'Conexión directa con consentimiento explícito',
        body: 'Los datos solo se envían cuando configuras un proveedor, otorgas consentimiento explícito e inicias una sesión activa; revocable en cualquier momento.',
      },
      {
        label: 'Modo Privado 100 % Local',
        title: 'Solo 127.0.0.1 — cero tráfico en la nube',
        body: 'Ejecuta llama-server integrado, Ollama, LM Studio, AMD Lemonade o Apple Silicon oMLX en 127.0.0.1 sin transmitir nada a internet.',
      },
    ],
    headings: {
      zeroTelemetry: '1. Cero telemetría, analíticas ni servidores del desarrollador',
      byok: '2. Proveedores de IA de terceros BYOK (Bring Your Own Key)',
      localMode: '3. Modo Privado 100 % Local (cero transmisión a la nube)',
      localStorage: '4. Almacenamiento local, límites de privacidad y borrado en un clic',
      stores: '5. Avisos de cumplimiento para Mac App Store y Microsoft Store',
      contact: '6. Contacto, solicitudes de privacidad y actualizaciones',
    },
    supportLinkLabel: 'Ir al Centro de soporte y solución de problemas',
  }),
  fr: makeLocalizedFallbackPolicy({
    metaTitle: 'Politique de confidentialité — Dive Makeup',
    metaDescription:
      'Dive Makeup ne collecte aucune télémétrie développeur et n’opère aucun serveur cloud. Consultez les flux BYOK, le Mode Privé 100 % Local et la conformité Mac App Store / Microsoft Store.',
    badge: 'Confidentialité et gouvernance des données',
    title: 'Politique de confidentialité',
    subtitle:
      'Dive Makeup repose sur zéro télémétrie développeur, un consentement explicite par fournisseur BYOK, un mode 100 % local sur 127.0.0.1 et des garde-fous de confidentialité non désactivables.',
    localeNotice:
      'Les engagements clés et les titres de section sont résumés en français. Le texte de référence détaillé (tableau des 16 fournisseurs BYOK, stockage local et mentions App Store / Microsoft Store) figure ci-dessous en anglais.',
    toc: [
      { id: 'zero-telemetry', label: 'Zéro télémétrie' },
      { id: 'byok-providers', label: 'Flux BYOK' },
      { id: 'local-private-mode', label: 'Mode 100 % local' },
      { id: 'local-storage', label: 'Stockage local' },
      { id: 'store-disclosures', label: 'App Store & MS Store' },
      { id: 'contact', label: 'Contact & mises à jour' },
    ],
    summaryCards: [
      {
        label: 'Serveurs développeur',
        title: 'Zéro serveur relais et zéro télémétrie',
        body: 'Aucun serveur backend développeur, aucune télémétrie d’usage et aucune collecte de captures d’écran, d’audio ou de clés API.',
      },
      {
        label: 'IA Cloud BYOK',
        title: 'Connexion directe après consentement explicite',
        body: 'Les données ne quittent votre appareil qu’après consentement explicite par fournisseur et uniquement pendant une session active ; révocable à tout moment.',
      },
      {
        label: 'Mode Privé 100 % Local',
        title: 'Boucle locale 127.0.0.1 uniquement',
        body: 'Exécutez llama-server intégré, Ollama, LM Studio, AMD Lemonade ou Apple Silicon oMLX en 127.0.0.1 sans aucune transmission cloud.',
      },
    ],
    headings: {
      zeroTelemetry: '1. Zéro télémétrie, analyse ou serveur cloud développeur',
      byok: '2. Fournisseurs d’IA tiers BYOK (Bring Your Own Key)',
      localMode: '3. Mode Privé 100 % Local (zéro transmission cloud)',
      localStorage: '4. Stockage local, garde-fous de confidentialité et suppression en un clic',
      stores: '5. Mentions de conformité Mac App Store et Microsoft Store',
      contact: '6. Contact, demandes de confidentialité et mises à jour',
    },
    supportLinkLabel: 'Accéder au Centre d’assistance et de dépannage',
  }),
};

export const PRIVACY_CONTACT_EMAIL = supportEmail;
