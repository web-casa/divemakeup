import type { Locale } from './i18n';
import { latestVersion } from './shared';

export interface ComparisonRow {
  dimension: string;
  skydive: string;
  diveMakeup: string;
}

export interface ProcessNode {
  id: string;
  binary: string;
  layer: string;
  role: string;
  summary: string;
  gate: string;
  permissions: string;
}

export interface DownloadPlatform {
  id: 'macos' | 'windows' | 'linux';
  name: string;
  requirement: string;
  architectures: string;
  packages: string[];
  status: string;
  statusTone: 'native' | 'preview';
  details: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface HomeCopy {
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  metrics: {
    value: string;
    label: string;
    detail: string;
  }[];
  comparison: {
    title: string;
    subtitle: string;
    colDimension: string;
    colSkydive: string;
    colDive: string;
    rows: ComparisonRow[];
    ctaLabel: string;
  };
  bento: {
    title: string;
    subtitle: string;
    gpu: {
      badge: string;
      title: string;
      body: string;
      specs: string[];
    };
    readonly: {
      badge: string;
      title: string;
      body: string;
      gateOutput: string[];
    };
    takeover: {
      badge: string;
      title: string;
      body: string;
      triggers: string[];
    };
    mcp: {
      badge: string;
      title: string;
      body: string;
      clients: string[];
      commandLabel: string;
    };
  };
  workflow: {
    eyebrow: string;
    title: string;
    subtitle: string;
    diagramAlt: string;
    steps: WorkflowStep[];
  };
  architecture: {
    title: string;
    subtitle: string;
    diagramAlt: string;
    gateLabel: string;
    roleLabel: string;
    permissionsLabel: string;
    processes: ProcessNode[];
    adrLinkLabel: string;
  };
  downloads: {
    title: string;
    subtitle: string;
    releaseButton: string;
    installDocsButton: string;
    quickBuildLabel: string;
    platforms: DownloadPlatform[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  footer: {
    tagline: string;
    docsHeading: string;
    projectHeading: string;
    complianceHeading: string;
    trademarkNotice: string;
    cleanRoomNote: string;
  };
}

export const homeContent: Record<Locale, HomeCopy> = {
  en: {
    hero: {
      eyebrow: `Apache-2.0 · v${latestVersion} · Open-Source Skydive Alternative`,
      titleLine1: 'Real-time visual tutor.',
      titleLine2: 'Controllable AI desktop.',
      subtitle:
        'A ~30 MB native Go + MyGo GPU desktop companion. Read-only screen guidance by default, explicit approval for every write.',
      primaryCta: `Download v${latestVersion}`,
      secondaryCta: 'Read the Docs',
    },
    metrics: [
      {
        value: '~30 MB',
        label: 'Native GPU Memory',
        detail: 'Zero Electron, zero WebView, pure Go + MyGo',
      },
      {
        value: '0 Write Deps',
        label: 'Default M1 UI Binary',
        detail: 'AST allowlist enforced across 6 OS/Arch targets',
      },
      {
        value: 'S01–S32',
        label: 'Adversarial Safety Matrix',
        detail: 'OS-peer + HMAC IPC, window_close floor, FrameGuard & LIFO Undo',
      },
      {
        value: 'MCP 2.0',
        label: 'Official Go MCP SDK',
        detail: 'stdio + loopback HTTP/SSE with Observe-First guard',
      },
    ],
    comparison: {
      title: 'Built as an open-source Skydive alternative',
      subtitle:
        'Live screen annotation and voice-guided tutoring without macOS-only lock-in, opaque telemetry, or forced subscription tiers.',
      colDimension: 'Dimension',
      colSkydive: 'OpenAI Skydive (Proprietary)',
      colDive: 'Dive Makeup (Apache-2.0)',
      ctaLabel: 'Explore full comparison',
      rows: [
        {
          dimension: 'OS Support',
          skydive: 'macOS 26+ only at launch',
          diveMakeup: 'macOS 14+ (AZERTY/QWERTZ/Dvorak + SCK app exclusion), Windows 10/11 (dual-monitor focus + Direct FluidCursor), Linux Wayland (Hyprland/Niri/Portal) & X11 XTEST + evdev',
        },
        {
          dimension: 'License & Runtime',
          skydive: 'Closed-source companion inside ChatGPT',
          diveMakeup: '100% Clean-Room Apache-2.0 (Open Source) pure Go + MyGo v1.0.0-beta.14 Native GPU (~30 MB RAM)',
        },
        {
          dimension: 'Models & Pricing',
          skydive: 'Locked to ChatGPT Pro / Business Premium',
          diveMakeup: '10x mixed execution (open_url/open_app <100ms, AX Top-40, actions[1..4]) · unified one-bar VAD + coexist mouse + AXPress · <250ms 0-token micro-commands & "show numbers" · 0ms FluidCursor 2D comet · <30ms 8-locale voice stop · BYOK + 5-backend local LLM',
        },
        {
          dimension: 'Default Permissions',
          skydive: 'High-privilege desktop automation upfront',
          diveMakeup: 'M1 Read-Only by default (zero OS write deps; S01–S32 safety matrix incl. window_close floor, Private Mode & LIFO ActionJournal Undo)',
        },
        {
          dimension: 'Agent Ecosystem',
          skydive: 'Closed proprietary runtime',
          diveMakeup: 'MCP 2.0 (stdio + loopback HTTP/SSE) with Observe-First guard, <15ms preemptive stop & SQLite WAL VFS',
        },
      ],
    },
    bento: {
      title: 'Nine pillars engineered for speed, clarity, and safety',
      subtitle:
        'Explore real 2× native desktop captures and hands-on micro-demos across rendering, Master-Detail model studio, Built-in Local LLM Engine, Keychain reuse, click-through overlays, and compile-time isolation.',
      gpu: {
        badge: 'Native Rendering',
        title: '~30 MB Native GPU UI with true click-through',
        body: 'Built on MyGo Signals with Metal, D3D11, and Vulkan backends. Launches in milliseconds with true Alpha == 0 transparent overlays and crisp HiDPI vector annotations.',
        specs: ['CGO_ENABLED=0 core', 'Zero Electron / WebView', 'Native Replay timeline'],
      },
      readonly: {
        badge: 'Compile-Time Boundary',
        title: 'M1 Read-Only by default',
        body: 'The default cmd/dive binary cannot execute clicks or keystrokes because write, broker, and SQLite packages are physically absent from its dependency graph.',
        gateOutput: [
          '$ ./scripts/check_gates.sh',
          '[PASS] Gate 1: Zero-MyGo pure Go core',
          '[PASS] Gate 2: cmd/dive zero write deps (6 targets)',
          '[PASS] Gate 2b-2e: AST FFI, uiclient & proposer isolation',
          '[PASS] Gate 3: cmd/dive-approval strict isolation',
        ],
      },
      takeover: {
        badge: 'Human Preemption',
        title: 'Millisecond physical takeover',
        body: 'Touch your physical mouse or keyboard, double-tap Esc, or hit Stop on the LiveBar to revoke the execution epoch immediately. An independent watchdog releases any held keys if the broker crashes.',
        triggers: ['Double-Esc global stop', 'Physical input preemption', 'InputLedger crash recovery'],
      },
      mcp: {
        badge: 'Open Agent Harness',
        title: 'BYOK models and official Go MCP stdio',
        body: 'Connect your own Qwen Omni Realtime, Gemini Live, or OpenAI/Anthropic-compatible planners. Expose 8 broker-governed desktop and Markdown VFS tools to external coding agents with zero static ticket files.',
        clients: ['Claude Desktop', 'Cursor', 'Codex CLI', 'Qwen3.8 Omni', 'Gemini 4 Live'],
        commandLabel: './bin/dive-launcher --print-mcp-config',
      },
    },
    workflow: {
      eyebrow: 'Four-Step Human-in-the-Loop',
      title: 'Observe privately. Guide visually. Approve writes.',
      subtitle:
        'Own-window capture exclusion prevents model self-pollution, while non-disableable privacy hard floors pause capture around sensitive apps.',
      diagramAlt:
        'Dive Makeup four-step safe workflow: Observe Privately, Guide Visually, Approve Writes, Takeover Anytime',
      steps: [
        {
          number: '01',
          title: 'Observe Privately',
          description:
            'Excludes LiveBar and overlays via SCContentFilter (macOS) and WDA_EXCLUDEFROMCAPTURE (Windows). Auto-pauses on password managers, UAC, SecureInput, and protected terminals.',
        },
        {
          number: '02',
          title: 'Guide Visually',
          description:
            'Streams line-based DSL primitives (circle, rect, line, arc, label, platter) onto click-through GPU layers, paired with Push-to-Talk voice or QuickInput.',
        },
        {
          number: '03',
          title: 'Approve Writes',
          description:
            'Only after explicit double confirmation does SafetyBroker spawn. High-risk proposals pause for an armed pointer click inside isolated cmd/dive-approval.',
        },
        {
          number: '04',
          title: 'Takeover Anytime',
          description:
            'Monotonic epochs revoke stale actions on interruption, focus shift, or disconnect. Every step is auditable inside the native GPU Replay timeline.',
        },
      ],
    },
    architecture: {
      title: 'Seven-process defense-in-depth isolation',
      subtitle:
        'Even if a model hallucinates or the UI layer were swapped, OS write privileges stay fenced behind verified peer credentials, mutual HMAC-SHA256 IPC, and an isolated approval process.',
      diagramAlt:
        'Dive Makeup multi-process defense-in-depth architecture across dive-launcher, read-only dive UI, SafetyBroker, approval, supervisor, runtime, and MCP',
      gateLabel: 'CI Isolation Gate',
      roleLabel: 'IPC Role',
      permissionsLabel: 'OS Privilege Scope',
      adrLinkLabel: 'Read ADR-0001 through ADR-0006',
      processes: [
        {
          id: 'launcher',
          binary: 'cmd/dive-launcher',
          layer: 'Orchestrator',
          role: 'RoleLauncher',
          summary:
            'Single .app and MSIX entry point. Boots only read-only cmd/dive on launch, orchestrates dynamic --mcp-stdio sessions, and delegates --doctor and --eval.',
          gate: 'Gate 1 (Zero-MyGo) + Gate 2e (Zero Broker/Executor/Store/SQLite)',
          permissions: 'Standard user process; passes 32-byte CSPRNG bootstrap key over private stdin pipe',
        },
        {
          id: 'ui',
          binary: 'cmd/dive',
          layer: 'M1 Read-Only UI',
          role: 'RoleUI (Read-Only)',
          summary:
            'Native GPU Tutor interface, Onboarding, Settings, transparent click-through Overlay, floating LiveBar, 3 offline sandboxes, and native Replay timeline.',
          gate: 'ADR-0002/0004 allowlist + AST Gates 2b–2d + uiclient-readonly',
          permissions: 'Screen Recording + optional Microphone only; zero Accessibility or write APIs',
        },
        {
          id: 'broker',
          binary: 'cmd/dive-broker',
          layer: 'M1.5 / M2 Control Plane',
          role: 'SafetyBroker (Authority)',
          summary:
            'Sole login-session authority owning OS input execution (purego CoreGraphics / SendInput), AF_UNIX peer + HMAC-SHA256 IPC, single-writer SQLite WAL, and Markdown VFS ACLs.',
          gate: 'Gate 1 (Zero-MyGo) + Fail-closed takeover monitor & target window verification',
          permissions: 'Spawned only after explicit user consent; Accessibility / SendInput fenced here',
        },
        {
          id: 'approval',
          binary: 'cmd/dive-approval',
          layer: 'M1.5 Interactive Gate',
          role: 'RoleApproval (Singleton)',
          summary:
            'Minimal persistent isolated approval dialog. Receives exclusive broker-signed ApprovalChallenge nonces and requires a fresh armed pointer press-and-release gesture.',
          gate: 'Gate 3 (Zero DSL, UI, uiclient, launcher, Broker, Executor, or Store imports)',
          permissions: 'Keyboard Enter/Space activation blocked; excluded from screen capture',
        },
        {
          id: 'supervisor',
          binary: 'cmd/dive-supervisor',
          layer: 'M1.5 Crash Safety',
          role: 'RoleSupervisor',
          summary:
            'Independent broker watchdog running outside the Windows Job Object. On broker crash, reads the atomic 0600 InputLedger snapshot and releases only app-owned held keys.',
          gate: 'Gate 1 (Zero-MyGo) + Release-only executor path',
          permissions: 'Never blindly releases user-held modifier keys',
        },
        {
          id: 'runtime',
          binary: 'cmd/dive-runtime',
          layer: 'M2 Dual-Engine Proposer',
          role: 'RoleRuntime (Untrusted)',
          summary:
            'Runs the Classic OpenAI/Anthropic-compatible planner alongside the tiered L0–L3 Decision Engine (local heuristics, gemini-decision-2, Cloudflare clef-flash, deepseek-v4.1-flash).',
          gate: 'Gate 1 (Zero-MyGo) + Gate 2e (Zero Broker/Executor/Store)',
          permissions: 'Zero direct OS write handles; submits versioned proposals over authenticated IPC',
        },
        {
          id: 'mcp',
          binary: 'cmd/dive-mcp',
          layer: 'M3 Agent Interop',
          role: 'RoleMCP (Untrusted)',
          summary:
            'Official Go MCP SDK stdio server exposing 8 bounded desktop, lease, task, and sandboxed VFS tools to Claude Desktop, Cursor, and Codex.',
          gate: 'Gate 1 (Zero-MyGo) + Gate 2e + Clean stdout JSON-RPC only',
          permissions: 'Leases auto-revoke on disconnect; permanent/shared memory writes denied by default',
        },
      ],
    },
    downloads: {
      title: 'Native packages for macOS, Windows, and Linux',
      subtitle:
        'Install signed releases from GitHub or compile all seven sibling binaries locally with Go 1.27.5.',
      releaseButton: `Download from GitHub Releases`,
      installDocsButton: 'Installation & Permissions Guide',
      quickBuildLabel: 'Build locally from source (Go 1.27.5)',
      platforms: [
        {
          id: 'macos',
          name: 'macOS 14+',
          requirement: 'Sonoma & newer',
          architectures: 'arm64 · amd64',
          packages: ['.dmg', '.app.tar.gz'],
          status: 'Full Native',
          statusTone: 'native',
          details:
            'ScreenCaptureKit, CoreGraphics purego executor, AudioCapture, CGEventTap. Apple Developer ID signing and notarization enabled on releases.',
        },
        {
          id: 'windows',
          name: 'Windows 10 / 11',
          requirement: 'Build 19041 (2004)+',
          architectures: 'amd64 · arm64',
          packages: ['.msix', '-portable.zip'],
          status: 'Full Native',
          statusTone: 'native',
          details:
            'DXGI Desktop Duplication, HDR LUT calibration, WDA_EXCLUDEFROMCAPTURE, SendInput (Per-Monitor DPI V2), and low-level physical takeover. Unsigned until SignPath Foundation open-source code signing approval (see CODE_SIGNING_POLICY.md).',
        },
        {
          id: 'linux',
          name: 'Linux',
          requirement: 'Wayland / X11 · GTK4',
          architectures: 'amd64 · arm64',
          packages: ['.deb', '.rpm', '.pkg.tar.zst', '.tar.gz'],
          status: 'Full Native (M4)',
          statusTone: 'native',
          details:
            'Formal M4 Linux support: MyGo GTK4/Vulkan UI, XDG Desktop Portal / PipeWire & X11 capture, 8-transform wlroots geometry, SO_PEERCRED IPC, MCP 2.0, and Arch Linux (.pkg.tar.zst / AUR divemakeup-bin).',
        },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      subtitle: 'Straight answers on architecture, model compatibility, privacy boundaries, and licensing.',
      items: [
        {
          question: 'How is Dive Makeup different from OpenAI Skydive?',
          answer:
            'OpenAI Skydive is a closed-source companion tied to macOS 26+ and ChatGPT Pro / Business Premium. Dive Makeup is an independent, 100% clean-room Apache-2.0 (OSI-approved Open Source) Go + MyGo implementation supporting macOS 14+, Windows 10/11, and Linux (Wayland & X11) with BYOK models, M1 read-only defaults, and an official Go MCP 2.0 SDK server.',
        },
        {
          question: 'Can Dive Makeup click or type without my permission?',
          answer:
            'No. On startup, dive-launcher starts only the M1 read-only cmd/dive binary, which does not even link OS input-injection or broker packages at compile time. Controlled write execution requires explicit in-UI double confirmation (or --accept-execution-consent for CLI MCP), and high-risk actions require a fresh armed click in the isolated cmd/dive-approval window.',
        },
        {
          question: 'Can I try Dive Makeup without an API key?',
          answer:
            'Yes. Dive Makeup ships with three zero-network offline practice sandboxes (flyer_annotate, guide_finder, and mock_form) plus deterministic --doctor and --eval modes so you can test transparent overlays, annotation DSL, and Replay with zero cloud credentials.',
        },
        {
          question: 'Which AI models and coding agents are supported?',
          answer:
            'For real-time tutoring, Dive Makeup supports verified BYOK endpoints for Alibaba Cloud Qwen3.8-Omni-Flash-Realtime and Google Gemini 4 Live. For decision gating and planning, it supports L0 local heuristics, Google gemini-decision-2, Cloudflare Workers AI clef-flash, and OpenAI/Anthropic-compatible planners. External agents including Claude Desktop, Cursor, and Codex connect over MCP stdio.',
        },
        {
          question: 'Where are my API keys and screenshots stored?',
          answer:
            'API keys are stored exclusively in the OS credential store (macOS Keychain or Windows Credential Manager) under com.webcasa.divemakeup. config.json rejects inline secrets fail-closed, and M1 stores no raw screenshots, audio recordings, or transcripts on disk by default.',
        },
        {
          question: 'Why does it use ~30 MB of RAM instead of Electron?',
          answer:
            'Dive Makeup is compiled to native machine code in Go 1.27.5 using the MyGo GPU UI framework (Metal on macOS, D3D11 on Windows, Vulkan on Linux) with zero bundled Chromium browser or Node.js runtime.',
        },
      ],
    },
    footer: {
      tagline:
        'Open-source (Apache-2.0), clean-room real-time visual desktop tutor & controllable AI Computer Use companion.',
      docsHeading: 'Documentation',
      projectHeading: 'Project',
      complianceHeading: 'Trust & AI Index',
      trademarkNotice:
        'Skydive and ChatGPT are products/trademarks of OpenAI. Dive Makeup is an independent Apache-2.0 open-source project and is not affiliated with, sponsored by, or endorsed by OpenAI.',
      cleanRoomNote: '100% Clean-Room Apache-2.0 (Open Source) · Built with Go 1.27.5 & MyGo Native GPU',
    },
  },
  zh: {
    hero: {
      eyebrow: `Apache-2.0 · v${latestVersion} · 开源跨平台 Skydive 替代方案`,
      titleLine1: '实时屏幕教学伙伴，',
      titleLine2: '可控 AI 桌面协作引擎。',
      subtitle:
        '约 30 MB 内存的纯 Go + MyGo 原生 GPU 桌面端。默认 M1 只读画圈指引，任何写操作均需显式隔离审批。',
      primaryCta: `下载 v${latestVersion}`,
      secondaryCta: '阅读文档',
    },
    metrics: [
      {
        value: '~30 MB',
        label: '原生 GPU 内存占用',
        detail: '零 Electron、零 WebView，100% 纯 Go + MyGo',
      },
      {
        value: '0 写入依赖',
        label: '默认 M1 只读界面',
        detail: '跨 6 大目标架构的 CI AST 白名单编译期强制门禁',
      },
      {
        value: 'S01–S32',
        label: '纵深安全对抗矩阵',
        detail: 'OS 身份 + HMAC IPC、window_close 硬下限、Private Mode 与 LIFO 撤销栈',
      },
      {
        value: 'MCP 2.0',
        label: '官方 Go MCP SDK',
        detail: 'stdio + 本地 HTTP/SSE，支持先观察后行动守卫',
      },
    ],
    comparison: {
      title: '为什么选择 Dive Makeup 作为 Skydive 开源替代',
      subtitle:
        '延续实时屏幕画圈指引与语音桌面教学体验，同时打破系统限制、消除闭源黑盒与高价订阅绑定。',
      colDimension: '对比维度',
      colSkydive: 'OpenAI Skydive（闭源商业版）',
      colDive: 'Dive Makeup（开源跨平台替代）',
      ctaLabel: '查看完整对比文档',
      rows: [
        {
          dimension: '系统支持',
          skydive: '首发仅限 macOS 26+',
          diveMakeup: 'macOS 14+（AZERTY/QWERTZ/Dvorak + SCK 应用级自排除）、Windows 10/11（双屏焦点 + 实验性 Direct FluidCursor）、Linux 原生 Wayland（Hyprland/Niri/Portal）与 X11 XTEST + evdev',
        },
        {
          dimension: '许可与运行时',
          skydive: 'ChatGPT 内嵌闭源客户端',
          diveMakeup: '100% 洁净室 Apache-2.0（OSI 认证开源）纯 Go + MyGo v1.0.0-beta.14 原生 GPU（约 30 MB 内存）',
        },
        {
          dimension: '模型与费用',
          skydive: '绑定 ChatGPT Pro / Business Premium',
          diveMakeup: '10x 混合执行（open_url/open_app <100ms、AX Top-40、actions[1..4]）· 单条合一 VAD + coexist 鼠标共存 + AXPress · <250ms 0 Token 微指令与“显示编号” · 0ms FluidCursor 2D 彗尾 · <30ms 8 语种语音急停 · 澄清续跑 + BYOK/本地引擎',
        },
        {
          dimension: '默认权限边界',
          skydive: '默认申请高权限桌面控制',
          diveMakeup: 'M1 默认只读教学（编译期零写入依赖，S01–S32 安全对抗含 window_close 硬下限、单应用隐私模式与 LIFO ActionJournal 撤销栈）',
        },
        {
          dimension: '开放 Agent 生态',
          skydive: '封闭运行时',
          diveMakeup: 'MCP 2.0（stdio + 回环 HTTP/SSE），支持先观察后行动守卫、<15ms 抢占急停与 SQLite WAL VFS',
        },
      ],
    },
    bento: {
      title: '九大核心设计，为原生速度、清晰交互与安全边界而生',
      subtitle:
        '直接查看 2× 真机高清画面并点击体验每一项核心能力：原生 GPU、3 标签模型与密钥复用、透明穿透标注、逐屏隐私授权与毫秒级急停。',
      gpu: {
        badge: '原生 GPU 渲染',
        title: '约 30 MB 内存，真 Alpha == 0 透明穿透',
        body: '基于 MyGo Signals 与 Metal / D3D11 / Vulkan 后端构建。秒级冷启动，支持高分屏清晰矢量画圈标注与 100% 原生 GPU 时间轴回放。',
        specs: ['CGO_ENABLED=0 核心', '零 Electron / WebView', '原生 GPU 回放时间轴'],
      },
      readonly: {
        badge: '编译期物理隔离',
        title: 'M1 默认只读教学隔离',
        body: '默认启动的 cmd/dive 界面二进制从依赖图中彻底剔除系统写入、Broker、键鼠注入与 SQLite 包，绝无越权执行可能。',
        gateOutput: [
          '$ ./scripts/check_gates.sh',
          '[PASS] Gate 1: Zero-MyGo 纯 Go 核心层检查',
          '[PASS] Gate 2: cmd/dive 6 架构零写入依赖',
          '[PASS] Gate 2b-2e: AST FFI、uiclient 与提议器隔离',
          '[PASS] Gate 3: cmd/dive-approval 独立审批隔离',
        ],
      },
      takeover: {
        badge: '人类物理抢占',
        title: '毫秒级物理键鼠随时接管',
        body: '双击 Esc、点击悬浮条停止按钮，或直接移动物理鼠标与按键，立刻撤销执行租约并清空标注；独立看门狗在异常退出时自动释放按住的按键，杜绝卡键。',
        triggers: ['双击 Esc 全局急停', '物理键鼠移动即接管', 'InputLedger 崩溃防卡键'],
      },
      mcp: {
        badge: '开放 Agent Harness',
        title: '自由 BYOK 与官方 Go MCP stdio',
        body: '自由接入您的 Qwen Omni Realtime、Gemini Live 与 OpenAI/Anthropic 兼容规划模型；一行命令生成 MCP 配置，无需静态票据文件即可向外部 Coding Agent 暴露 8 个受控桌面与 VFS 工具。',
        clients: ['Claude Desktop', 'Cursor', 'Codex CLI', 'Qwen3.8 Omni', 'Gemini 4 Live'],
        commandLabel: './bin/dive-launcher --print-mcp-config',
      },
    },
    workflow: {
      eyebrow: '四步人机协同闭环',
      title: '隐私边界观察，透明画圈指引，按需隔离执行。',
      subtitle:
        '系统级自画面排除杜绝模型“看见自己画的圈”死循环，不可关闭的隐私硬下限在敏感窗口出现时自动暂停采集。',
      diagramAlt: 'Dive Makeup 四步人机协同闭环：隐私边界观察、透明画圈指引、隔离审批执行、随时物理接管',
      steps: [
        {
          number: '01',
          title: '隐私边界观察',
          description:
            '在 macOS 使用 SCContentFilter、Windows 使用 WDA_EXCLUDEFROMCAPTURE 排除自身窗口；遇到密码管理器、UAC、SecureInput 或受保护终端自动安全暂停。',
        },
        {
          number: '02',
          title: '透明画圈指引',
          description:
            '实时流式解析行级 DSL 指令（circle、rect、line、arc、label、platter）渲染至点击穿透 GPU 透明层，配合按住说话语音或文字快捷输入。',
        },
        {
          number: '03',
          title: '隔离审批执行',
          description:
            '仅在界面二次确认后才拉起 SafetyBroker。高风险操作暂停在独立进程 cmd/dive-approval 中，强制等待武装后的全新鼠标点击确认。',
        },
        {
          number: '04',
          title: '随时物理接管',
          description:
            '单调递增 Epoch 在中断、焦点切换或断连时立即作废过期提议；所有步骤沉淀至 SQLite WAL 并可在原生 GPU 时间轴逐帧审计回放。',
        },
      ],
    },
    architecture: {
      title: '7 进程纵深安全隔离架构',
      subtitle:
        '即便模型产生幻觉或 UI 层被替换，系统级写操作权限依然严格封锁在 OS 对等身份验证、双向 HMAC-SHA256 IPC 与独立审批进程之后。',
      diagramAlt: 'Dive Makeup 7 进程纵深隔离架构图：涵盖 dive-launcher、只读 UI、SafetyBroker、独立审批、看门狗、Runtime 与 MCP',
      gateLabel: 'CI 强制安全门禁',
      roleLabel: 'IPC 认证角色',
      permissionsLabel: '系统权限边界',
      adrLinkLabel: '阅读 ADR-0001 至 ADR-0006 完整架构决策',
      processes: [
        {
          id: 'launcher',
          binary: 'cmd/dive-launcher',
          layer: '统一编排入口',
          role: 'RoleLauncher',
          summary:
            '.app 与 MSIX 唯一用户入口。默认仅启动只读 cmd/dive，按需动态编排 --mcp-stdio 会话，并代理执行 --doctor 体检与 --eval 评测。',
          gate: 'Gate 1（零 MyGo）+ Gate 2e（严禁链接 Broker/Executor/Store/SQLite）',
          permissions: '普通用户进程；通过匿名 stdin 管道一次性传递 32 字节 CSPRNG 启动密钥',
        },
        {
          id: 'ui',
          binary: 'cmd/dive',
          layer: 'M1 只读教学界面',
          role: 'RoleUI（严格只读）',
          summary:
            '原生 GPU 只读教学界面、引导页、设置中心、透明穿透标注层、悬浮 LiveBar、3 套内置离线沙盒与原生 GPU Replay 回放。',
          gate: 'ADR-0002/0004 白名单 + AST 门禁 2b–2d + uiclient-readonly',
          permissions: '仅申请屏幕录制与可选麦克风；零辅助功能、零写入 API、零直连 IPC',
        },
        {
          id: 'broker',
          binary: 'cmd/dive-broker',
          layer: 'M1.5 / M2 控制平面',
          role: 'SafetyBroker（唯一权威）',
          summary:
            '登录会话唯一安全权威：掌管零 CGO 键鼠执行器（CoreGraphics / SendInput）、OS 身份 + HMAC-SHA256 AF_UNIX IPC、SQLite WAL 单写者与 Markdown VFS ACL。',
          gate: 'Gate 1（零 MyGo）+ 接管监听就绪检查与目标窗口防 TOCTOU 校验',
          permissions: '仅在用户显式同意后启动；辅助功能与键鼠注入严格收口至此',
        },
        {
          id: 'approval',
          binary: 'cmd/dive-approval',
          layer: 'M1.5 独立审批门',
          role: 'RoleApproval（单实例）',
          summary:
            '极简常驻独立交互审批窗。独占接收 Broker 签名的 ApprovalChallenge 随机挑战，强制要求武装后的全新鼠标按压释放手势。',
          gate: 'Gate 3（严禁导入 DSL、UI、uiclient、launcher、Broker、Executor、Store）',
          permissions: '屏蔽键盘回车/空格误触确认；强制开启防截屏自画面排除',
        },
        {
          id: 'supervisor',
          binary: 'cmd/dive-supervisor',
          layer: 'M1.5 崩溃兜底',
          role: 'RoleSupervisor',
          summary:
            '独立于 Windows Job Object 的 Broker 看门狗。当 Broker 异常崩溃时，读取 0600 原子 InputLedger 快照，仅释放应用自身按住的按键与鼠标键。',
          gate: 'Gate 1（零 MyGo）+ 仅调用释放路径执行器',
          permissions: '绝不误释放用户自己按住的修饰键',
        },
        {
          id: 'runtime',
          binary: 'cmd/dive-runtime',
          layer: 'M2 双引擎提议器',
          role: 'RoleRuntime（非信任）',
          summary:
            '运行 OpenAI/Anthropic 兼容经典规划器与 L0–L3 分层决策引擎（本地启发式、gemini-decision-2、Cloudflare clef-flash、deepseek-v4.1-flash）。',
          gate: 'Gate 1（零 MyGo）+ Gate 2e（零 Broker/Executor/Store）',
          permissions: '零 OS 写入句柄；所有动作提议必须经由认证 IPC 交由 SafetyBroker 裁决',
        },
        {
          id: 'mcp',
          binary: 'cmd/dive-mcp',
          layer: 'M3 开放生态',
          role: 'RoleMCP（非信任）',
          summary:
            '官方 Go MCP SDK stdio 服务端，向 Claude Desktop、Cursor、Codex 暴露 8 个受控桌面、租约、任务与沙盒 VFS 工具。',
          gate: 'Gate 1（零 MyGo）+ Gate 2e + stdout 纯净 JSON-RPC 输出',
          permissions: '断连立即撤销写租约；默认拒绝修改永久记忆与共享记忆文件',
        },
      ],
    },
    downloads: {
      title: '原生桌面安装包，覆盖 macOS、Windows 与 Linux',
      subtitle: '前往 GitHub Releases 下载已签名正式安装包，或使用 Go 1.27.5 本地一键编译全部 7 个二进制。',
      releaseButton: '前往 GitHub Releases 下载',
      installDocsButton: '查看安装与权限指南',
      quickBuildLabel: '从源码本地构建（Go 1.27.5）',
      platforms: [
        {
          id: 'macos',
          name: 'macOS 14+',
          requirement: 'Sonoma 及更新版本',
          architectures: 'arm64 · amd64',
          packages: ['.dmg', '.app.tar.gz'],
          status: '完整原生',
          statusTone: 'native',
          details:
            'ScreenCaptureKit、纯 Go CoreGraphics 执行器、AudioCapture 与 CGEventTap；正式发布流水线已启用 Apple Developer ID 签名与官方公证。',
        },
        {
          id: 'windows',
          name: 'Windows 10 / 11',
          requirement: 'Build 19041 (2004)+',
          architectures: 'amd64 · arm64',
          packages: ['.msix', '-portable.zip'],
          status: '完整原生',
          statusTone: 'native',
          details:
            'DXGI 桌面采集、HDR 白点校准、WDA_EXCLUDEFROMCAPTURE 自画面排除、Per-Monitor DPI V2 感知的 SendInput 与底层物理键鼠抢占钩子（待 SignPath Foundation 开源代码签名批复前为未签名包，详见 CODE_SIGNING_POLICY.md）。',
        },
        {
          id: 'linux',
          name: 'Linux',
          requirement: 'Wayland / X11 · GTK4',
          architectures: 'amd64 · arm64',
          packages: ['.deb', '.rpm', '.pkg.tar.zst', '.tar.gz'],
          status: 'M4 正式原生',
          statusTone: 'native',
          details:
            'M4 正式原生支持：MyGo GTK4/Vulkan 界面、XDG Desktop Portal / PipeWire 与 X11 采集、wlroots 8 变换坐标、SO_PEERCRED IPC、MCP 2.0 及 Arch Linux（.pkg.tar.zst / AUR divemakeup-bin）。',
        },
      ],
    },
    faq: {
      title: '常见问题',
      subtitle: '关于与 Skydive 的区别、权限隔离、模型接入与许可协议的直接解答。',
      items: [
        {
          question: 'Dive Makeup 和 OpenAI Skydive 有什么区别？',
          answer:
            'OpenAI Skydive 是仅支持 macOS 26+ 且绑定 ChatGPT Pro / Business Premium 的闭源客户端。Dive Makeup 是完全独立、100% 洁净室 Apache-2.0（OSI 认证开源）的 Go + MyGo 原生实现，支持 macOS 14+、Windows 10/11 与 Linux（Wayland & X11），支持自由 BYOK 多模型、默认 M1 只读隔离，并内置官方 Go MCP 2.0 SDK 服务端。',
        },
        {
          question: 'Dive Makeup 会在未经允许的情况下帮我点击鼠标或输入键盘吗？',
          answer:
            '不会。通过 dive-launcher 启动时默认只运行 M1 只读进程 cmd/dive，它在编译层面压根没有链接任何键鼠注入或 Broker 包。仅在您在界面中显式二次确认开启受控执行（或 CLI 显式传入 --accept-execution-consent）后才会启动 SafetyBroker，且高风险操作会强制暂停在独立进程 cmd/dive-approval 中等待您主动点击确认。',
        },
        {
          question: '没有配置 API Key 可以体验吗？',
          answer:
            '完全可以。项目内置 3 套零网络离线练习沙盒（flyer_annotate 海报批注、guide_finder 调音台控件定位、mock_form 报销表单稽核），并附带 --doctor 离线体检与 --eval 确定性评测命令，无需任何云端凭据即可体验透明画圈指引与原生 GPU 回放。',
        },
        {
          question: '目前支持哪些 AI 模型和外部 Coding Agent？',
          answer:
            '实时屏幕教学支持经验证的阿里云 Qwen3.8-Omni-Flash-Realtime 与 Google Gemini 4 Live 官方接口；分层决策与经典规划支持 L0 本地启发式、Google gemini-decision-2、Cloudflare Workers AI clef-flash 以及 OpenAI/Anthropic 兼容模型；外部 Agent 如 Claude Desktop、Cursor、Codex 可通过标准 MCP stdio 协议直连。',
        },
        {
          question: '我的 API Key 和屏幕画面会被保存在哪里？',
          answer:
            'API Key 仅保存在操作系统原生凭据库（macOS Keychain / Windows Credential Manager，服务名 com.webcasa.divemakeup）中。config.json 遇到内联密钥会 fail-closed 拒绝加载；M1 模式下默认不在磁盘留存原始截图、录音或转写文本。',
        },
        {
          question: '为什么只需约 30 MB 内存，而不用 Electron？',
          answer:
            'Dive Makeup 使用 Go 1.27.5 与 MyGo 原生 GPU 界面框架直接编译为机器码，底层直连 macOS Metal、Windows D3D11 与 Linux Vulkan，零内置 Chromium 浏览器或 Node.js 运行时开销。',
        },
      ],
    },
    footer: {
      tagline: '100% 洁净室 Apache-2.0 开源实时屏幕教学伙伴与可控 AI Computer Use 协作引擎。',
      docsHeading: '核心文档',
      projectHeading: '项目资源',
      complianceHeading: '合规与 AI 索引',
      trademarkNotice:
        'Skydive 与 ChatGPT 为 OpenAI 旗下产品/商标。Dive Makeup 是一款独立研发的 Apache-2.0 开源替代项目，与 OpenAI 无任何隶属、赞助或背书关系。',
      cleanRoomNote: '100% Clean-Room Apache-2.0 (Open Source) · Go 1.27.5 + MyGo Native GPU',
    },
  },
};
