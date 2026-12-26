import type { SiteLocale } from './site-locales';
import { latestVersion, msStoreProductId } from './shared';

export interface LocalPortRow {
  backend: string;
  port: string;
  verifyCmd: string;
  notes: string;
}

export interface PlatformSupportRow {
  platform: string;
  arch: string;
  channels: string;
  status: string;
  permissions: string;
}

export interface SupportPageCopy {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  title: string;
  subtitle: string;
  localeNotice?: string;
  channels: {
    issues: { title: string; badge: string; body: string; cta: string };
    discussions: { title: string; badge: string; body: string; cta: string };
    docs: { title: string; badge: string; body: string; cta: string };
    email: { title: string; badge: string; body: string; cta: string };
  };
  troubleshootingHeading: string;
  troubleshootingSubtitle: string;
  troubleshootCards: {
    id: string;
    badge: string;
    title: string;
    steps: string[];
    tip: string;
  }[];
  localPorts: {
    heading: string;
    intro: string;
    columns: {
      backend: string;
      port: string;
      verify: string;
      notes: string;
    };
    rows: LocalPortRow[];
  };
  security: {
    badge: string;
    heading: string;
    body: string;
    bullets: string[];
    advisoryCta: string;
    emailCta: string;
  };
  matrix: {
    heading: string;
    intro: string;
    columns: {
      platform: string;
      arch: string;
      channels: string;
      status: string;
      permissions: string;
    };
    rows: PlatformSupportRow[];
    footprintFootnote: string;
  };
  privacyBanner: {
    title: string;
    body: string;
    cta: string;
  };
}

const EN_SUPPORT: SupportPageCopy = {
  metaTitle: 'Support & Troubleshooting — Dive Makeup',
  metaDescription:
    `Official support center for Dive Makeup v${latestVersion}: macOS 14+ / macOS 26 TCC permissions, Microsoft Store & Windows 11 SmartScreen notes, CLI Subscription Bridges (Direct builds), custom Ollama/LM Studio loopback URLs, Linux Wayland shortcuts, GitHub Issues, and private security disclosure.`,
  badge: 'Support & Help Center',
  title: 'Support & Troubleshooting',
  subtitle:
    `Quick fixes for OS permissions, CLI Subscription Bridges, custom local inference loopback URLs, official GitHub tracking, security disclosures, and the v${latestVersion} platform support matrix.`,
  channels: {
    issues: {
      title: 'GitHub Issues',
      badge: 'Primary Bug Tracker',
      body: 'Report bugs, request features, or share platform logs (please remove any personal data or keys first).',
      cta: 'Open an Issue',
    },
    discussions: {
      title: 'GitHub Discussions',
      badge: 'Community Q&A',
      body: 'Ask workflow questions, compare BYOK / local vision models, and share MCP 2.0 integration recipes.',
      cta: 'Join Discussions',
    },
    docs: {
      title: 'Documentation',
      badge: 'Guides & Reference',
      body: 'Step-by-step setup guides for M1 Read-Only Tutor, M1.5 Isolated Approval, MCP 2.0, and local GGUF engines.',
      cta: 'Read Docs',
    },
    email: {
      title: 'Direct Support Email',
      badge: 'Store & Private Inquiries',
      body: 'Contact maintainers directly for Mac App Store / Microsoft Store questions, accessibility help, or privacy inquiries.',
      cta: 'Email support@dive.makeup',
    },
  },
  troubleshootingHeading: 'Quick Troubleshooting',
  troubleshootingSubtitle:
    'Most installation or connection questions come down to OS capture permissions or local loopback ports.',
  troubleshootCards: [
    {
      id: 'macos-tcc',
      badge: 'macOS 14+ (incl. macOS 26 Tahoe)',
      title: 'Screen Recording & Microphone (TCC) Permissions',
      steps: [
        'Open System Settings → Privacy & Security → Screen & System Audio Recording and enable Dive Makeup.',
        'If macOS prompts to quit & reopen after first grant, click Quit & Reopen—Dive Makeup persists pending_tcc_restart and resumes onboarding cleanly.',
        'Microphone access (Privacy & Security → Microphone) is optional for Tap-to-Talk (<300ms click latches continuous listening that survives focus switches) and Hold-to-Talk (>=300ms release-to-send) voice input; denying it still allows QuickInput text guidance and all 3 offline Practice Sandboxes.',
        'Stage Manager (v0.7.11+): Dive Makeup filters out WindowManager/Dock shell layers automatically, routes non-pointer launch actions (open_app / open_url / launch hotkeys) through minimal-privilege "desktop" targeting while keeping pointer actions fail-closed, and waits for two matching WindowID + Bounds samples during window transitions.',
        'Lockdown Mode (v0.7.11+): If macOS Lockdown Mode slows down app activation, Dive Makeup falls back once to AXFrontmost (when Accessibility is granted) and reports a read-only LDMGlobalEnabled diagnostic in row 3 of the 5-row Check my computer self-check.',
        'Upgrading from an unsigned local build to the Mac App Store or notarized .dmg? Toggle Dive Makeup off/on in Screen Recording (or run tccutil reset ScreenCapture) so macOS binds the new code signature.',
        'On macOS 26 Tahoe, the compact 260×44 Floating Island and 44×44 MiniOrb use ScreenCaptureKit own-window exclusion automatically alongside native self-pollution checks.',
      ],
      tip: 'Mac App Store M1 Read-Only builds never request Accessibility, Input Monitoring, or Apple Events permissions.',
    },
    {
      id: 'cli-bridges',
      badge: 'Direct Builds Only · Read-Only Probes',
      title: 'Subscription CLI Bridges Troubleshooting',
      steps: [
        'CLI Subscription Bridges (Tier-1: Codex, OpenCode, Claude Code, Pi, AGY, Kimi; Tier-2 opt-in: Cursor, Copilot, Gemini CLI, Qoder, CodeBuddy, Qwen Code) appear only in Direct builds—Store editions intentionally hide and disable them.',
        'Ensure the target CLI executable is installed on your PATH (or launch from an environment exposing its bin folder) and already signed in interactively via the vendor’s own CLI.',
        'Open Control Center → CLI Subscription Bridge and run the read-only verified probe. Dive Makeup never persists unverified bridges and never falls back silently to HTTPS API billing.',
        'If the default model ID changes for your subscription tier, enter an exact custom model override (Planner.CLIBridgeModel) right in the bridge pane.',
      ],
      tip: 'Only verified local CLI bridges are persisted in config.json (Planner.CLIBridge / Planner.CLIBridgeModel).',
    },
    {
      id: 'windows-store',
      badge: `Windows 10/11 · Store ID ${msStoreProductId}`,
      title: 'Microsoft Store & Windows SmartScreen Notes',
      steps: [
        `Microsoft Store (${msStoreProductId}): Installs as a Store-signed MSIX package with automatic updates and zero SmartScreen prompts.`,
        'GitHub Releases (.msix / -portable.zip): If Windows Defender SmartScreen flags a newly published open-source release, verify the SHA-256 checksum on the GitHub Release page, then select More info → Run anyway.',
        'Portable ZIP users: Extract all 7 sibling executables into the SAME real folder (no symlinks) and always launch via dive-launcher.exe so SafetyBroker canonical binary checks succeed.',
        'Elevated / UAC windows: M1 Read-Only runs at standard Medium integrity (DXGI with automatic GDI fallback). In M1.5, Windows UIPI intentionally blocks input injection into Administrator/UAC prompts (fail-closed) across 8-locale UAC labels.',
        'On Windows 11 (v0.7.2+), the 260×44 Floating Island and 44×44 MiniOrb use true transparent compositing (eliminating DWM Acrylic slabs and ghosting), activate WDA_EXCLUDEFROMCAPTURE before probing, and eliminate AB-BA window deadlocks.',
        'On Windows 11, the broker-synced 460×280 isolated approval window anchors automatically to a safe screen corner via MsgApprovalWindowBounds.',
      ],
      tip: 'Use the Settings → Diagnostics screen or run dive-launcher.exe --doctor to verify DXGI capture and Windows Credential Manager health.',
    },
    {
      id: 'linux-wayland',
      badge: 'Linux · Wayland (wlroots) & X11',
      title: 'Wayland Shortcuts, Portals & Keyring',
      steps: [
        'Wayland ScreenCast requires xdg-desktop-portal plus your compositor backend (xdg-desktop-portal-gtk, -kde, -wlr, or -hyprland) and an active PipeWire session.',
        'Because Wayland isolates global keyboard hooks by design, bind Push-to-Talk or Toggle LiveBar via your desktop GlobalShortcuts portal / compositor keybindings, or click directly on the floating LiveBar pill.',
        'All 8 wlroots output rotation/flip transforms (0°/90°/180°/270° and flipped variants) are supported automatically for overlay coordinate alignment.',
        'Ensure your desktop keyring (GNOME Keyring / KWallet via Secret Service) is unlocked so BYOK API keys save cleanly without falling back.',
      ],
      tip: 'Run dive-launcher --doctor in a terminal to check GTK4/Vulkan, Portal/PipeWire, and SO_PEERCRED IPC status.',
    },
  ],
  localPorts: {
    heading: 'Local LLM Engine Ports & Loopback Health Checks',
    intro:
      'In 100% Local Private Mode, Dive Makeup communicates strictly over 127.0.0.1 loopback. Confirm your local inference server is listening on the expected port and has a vision-capable model loaded (such as Qwen3-VL or Gemma 4):',
    columns: {
      backend: 'Local Engine Backend',
      port: 'Default Loopback Endpoint',
      verify: 'Quick Health Check',
      notes: 'Troubleshooting Notes',
    },
    rows: [
      {
        backend: 'Embedded llama-server',
        port: '127.0.0.1 (managed port)',
        verifyCmd: 'Control Center → Local Engine → Status',
        notes: 'Managed automatically by Dive Makeup (Thin on-demand download or Bundled GGUF). No manual server command needed.',
      },
      {
        backend: 'Ollama',
        port: 'http://127.0.0.1:11434 (or custom loopback)',
        verifyCmd: 'curl http://127.0.0.1:11434/api/tags',
        notes: 'Start with "ollama serve" and pull a vision model ("ollama pull qwen3-vl:4b"). For custom loopback ports, set LocalLLM.OllamaBaseURL in Control Center → Local Engine.',
      },
      {
        backend: 'LM Studio',
        port: 'http://127.0.0.1:1234 (or custom loopback)',
        verifyCmd: 'curl http://127.0.0.1:1234/v1/models',
        notes: 'Open LM Studio → Developer tab → load a vision GGUF model and toggle Local Server ON. For custom loopback ports, set LocalLLM.LMStudioBaseURL.',
      },
      {
        backend: 'AMD Lemonade Server',
        port: 'http://127.0.0.1:13305',
        verifyCmd: 'curl http://127.0.0.1:13305/api/v1/models',
        notes: 'Native Ryzen CPU/GPU/NPU OpenAI-compatible local backend on port 13305 (Windows & Linux).',
      },
      {
        backend: 'Apple Silicon oMLX',
        port: 'http://127.0.0.1:8000 (or custom port)',
        verifyCmd: 'curl http://127.0.0.1:8000/v1/models',
        notes: 'If running oMLX on a non-default port, enter the exact 127.0.0.1:<port> URL in Control Center → Local Engine.',
      },
    ],
  },
  security: {
    badge: 'Responsible Disclosure',
    heading: 'Security Vulnerability Reporting',
    body: 'Please do NOT open a public GitHub Issue for suspected security vulnerabilities—especially issues involving SafetyBroker authorization, IPC peer authentication, cmd/dive-approval bypass, privacy hard-floor bypass, or OS Keychain secret exposure.',
    bullets: [
      'Report privately via GitHub Security Advisories (preferred) or email security@dive.makeup.',
      `Include your Dive Makeup version (e.g., v${latestVersion}), OS & architecture, minimal reproduction steps, and affected security invariant.`,
      'Never attach real API keys, personal passwords, or unredacted desktop screenshots to vulnerability reports.',
      'Maintainers aim to acknowledge valid private reports within 48 hours and coordinate patched releases with credit.',
    ],
    advisoryCta: 'Submit Private Security Advisory',
    emailCta: 'Email security@dive.makeup',
  },
  matrix: {
    heading: `Version v${latestVersion} & Platform Support Matrix`,
    intro: `Current stable release: Dive Makeup v${latestVersion} (Apache-2.0, OSI-approved Open Source, Go 1.27.5 CGO_ENABLED=0 + MyGo Native GPU).`,
    columns: {
      platform: 'Operating System',
      arch: 'Architectures',
      channels: 'Official Distribution',
      status: 'Support Tier',
      permissions: 'Default M1 Permissions',
    },
    rows: [
      {
        platform: 'macOS 14+ (incl. macOS 26 Tahoe)',
        arch: 'arm64, amd64',
        channels: 'Mac App Store (Sandbox) · GitHub .dmg (Notarized)',
        status: 'Full Native (Metal)',
        permissions: 'Screen Recording + optional Mic (zero Accessibility/Input Monitoring)',
      },
      {
        platform: 'Windows 10 (2004+) & Windows 11',
        arch: 'amd64, arm64',
        channels: `Microsoft Store (${msStoreProductId}, MSIX) · GitHub .msix / -portable.zip`,
        status: 'Full Native (Direct3D 11 + DXGI)',
        permissions: 'Medium integrity DXGI capture + optional Mic (UIPI fail-closed)',
      },
      {
        platform: 'Linux (Wayland wlroots & X11)',
        arch: 'amd64, arm64',
        channels: 'GitHub .deb, .rpm, .pkg.tar.zst, .tar.gz · AUR divemakeup-bin',
        status: 'Full Native M4 (GTK4 / Vulkan)',
        permissions: 'XDG Portal / PipeWire or X11 capture + SO_PEERCRED IPC',
      },
    ],
    footprintFootnote:
      'Memory footprint note: The ~30 MB RAM figure measures the core native M1 UI process (cmd/dive) and explicitly excludes optional local GGUF inference engines (llama-server, Ollama, LM Studio, Lemonade, oMLX), whose RAM/VRAM usage depends on the local model size you choose to load.',
  },
  privacyBanner: {
    title: 'Looking for privacy & data-handling disclosures?',
    body: 'Read our complete zero-telemetry commitment, 16-provider BYOK data-flow table, 100% Local Private Mode details, and Mac App Store / Microsoft Store compliance notes.',
    cta: 'Read Privacy Policy',
  },
};

const ZH_SUPPORT: SupportPageCopy = {
  metaTitle: '技术支持与故障排查 — Dive Makeup',
  metaDescription:
    `Dive Makeup v${latestVersion} 官方技术支持中心：macOS 14+ / macOS 26 权限指引、Microsoft Store 与 Windows 11 说明、只读订阅 CLI 桥接（Direct 构建）、Ollama / LM Studio 自定义回环端口、Linux Wayland 快捷键、GitHub Issues 与安全漏洞披露。`,
  badge: '技术支持与帮助中心',
  title: '技术支持与故障排查',
  subtitle:
    `涵盖系统权限、CLI 订阅桥接、自定义本地推理回环地址、官方 GitHub 反馈渠道、安全漏洞私密披露及 v${latestVersion} 平台支持矩阵。`,
  channels: {
    issues: {
      title: 'GitHub Issues',
      badge: '主要缺陷跟踪',
      body: '提交 Bug 报告、功能建议或脱敏后的诊断日志（提交前请务必移除个人隐私信息或 API 密钥）。',
      cta: '提交 Issue',
    },
    discussions: {
      title: 'GitHub Discussions',
      badge: '社区问答讨论',
      body: '交流使用技巧、对比 BYOK 云端与本地视觉模型效果，分享 MCP 2.0 接入配置。',
      cta: '进入社区讨论',
    },
    docs: {
      title: '完整中文文档',
      badge: '指南与架构参考',
      body: '查阅 M1 只读教学、M1.5 隔离审批、MCP 2.0 集成以及 5 后端本地引擎的分步手册。',
      cta: '阅读中文文档',
    },
    email: {
      title: '直达支持邮箱',
      badge: '商店合规与私密咨询',
      body: '如需咨询 Mac App Store / Microsoft Store 相关问题、无障碍辅助或隐私合顾问询，请直接发送邮件。',
      cta: '发送至 support@dive.makeup',
    },
  },
  troubleshootingHeading: '常见故障快速排查',
  troubleshootingSubtitle: '绝大多数安装或连接问题均与操作系统采集权限或本机回环端口设置有关。',
  troubleshootCards: [
    {
      id: 'macos-tcc',
      badge: 'macOS 14+（含 macOS 26 Tahoe）',
      title: '屏幕录制与麦克风（TCC）权限排查',
      steps: [
        '前往「系统设置 → 隐私与安全性 → 录屏与系统录音」，勾选启用 Dive Makeup。',
        '首次授权后 macOS 会提示退出并重新打开应用，点击「退出并重新打开」即可——Dive Makeup 会自动保存 pending_tcc_restart 状态并平滑续接引导流程。',
        '「麦克风」权限（隐私与安全性 → 麦克风）用于轻点切换（<300ms 锁定持续聆听、切窗不断麦）与长按对讲（>=300ms 松手发送）双模语音输入；拒绝麦克风权限后仍可正常使用文字快捷输入与全部 3 套离线沙盒。',
        '台前调度 Stage Manager（v0.7.11+）：Dive Makeup 自动过滤 WindowManager / Dock 系统壳层，仅允许非指针唤醒动作（open_app / open_url / 启动热键）走最小权限 "desktop" 路由（指针点击保持 fail-closed），并等待连续两次一致的 WindowID + Bounds 几何沉降。',
        '锁定模式 Lockdown Mode（v0.7.11+）：若系统锁定模式导致应用置顶缓慢，在已授权辅助功能时会执行一次 AXFrontmost 置顶回退，并在 5 行「检查我的电脑」第 3 行展示只读 LDMGlobalEnabled 诊断提示。',
        '若从本地未签名开发版切换为 Mac App Store 版或官方公证 .dmg 后无法采集，请在录屏列表中先关闭再重新开启 Dive Makeup（或执行 tccutil reset ScreenCapture）以刷新签名绑定。',
        '在 macOS 26 Tahoe 上，全新 260×44 悬浮灵动岛与 44×44 迷你圆球继续结合 ScreenCaptureKit 自身窗口排除与自污染自动巡检。',
      ],
      tip: 'Mac App Store M1 只读沙盒版绝不会申请辅助功能（Accessibility）、输入监控或 Apple Events 权限。',
    },
    {
      id: 'cli-bridges',
      badge: '仅官网 Direct 构建 · 只读探针',
      title: '订阅 CLI 桥接排查（Codex / Claude / OpenCode 等）',
      steps: [
        '只读订阅 CLI 桥接（Tier-1：Codex、OpenCode、Claude Code、Pi、AGY、Kimi；Tier-2 可选：Cursor、Copilot、Gemini CLI、Qoder、CodeBuddy、Qwen Code）仅在官网 Direct 构建中提供；应用商店版会自动隐藏并禁用。',
        '请确认目标 CLI 已安装到当前 PATH 中（或所在目录已暴露给应用），并已通过其官方命令行完成交互式登录。',
        '在「控制中心 → CLI 订阅桥接」中执行只读实测探针。Dive Makeup 绝不持久化未通过校验的桥接配置，也绝不静默回退至 HTTPS 按量 API。',
        '若你的订阅档位变更了默认模型名，可直接在桥接面板填写自定义模型 ID（对应 Planner.CLIBridgeModel）。',
      ],
      tip: '仅通过只读验证的 CLI 桥接会写入 config.json（Planner.CLIBridge / Planner.CLIBridgeModel）。',
    },
    {
      id: 'windows-store',
      badge: `Windows 10/11 · 商店 ID ${msStoreProductId}`,
      title: 'Microsoft Store 与 Windows SmartScreen 说明',
      steps: [
        `Microsoft Store（${msStoreProductId}）：采用官方商店签名的 MSIX 打包分发，支持自动更新且不会触发 SmartScreen 警告。`,
        'GitHub Releases（.msix / -portable.zip）：新发布的开源版本首次运行若遇到 Windows Defender SmartScreen 提示，请先核对 GitHub Release 页面的 SHA-256 校验值，再点击「更多信息 → 仍要运行」。',
        'Portable 便携压缩包用户：务必将全部 7 个同级 .exe 解压至同一真实目录（勿使用符号链接），并始终通过 dive-launcher.exe 启动以通过 SafetyBroker 规范路径核验。',
        '管理员 / UAC 窗口行为：M1 只读模式以标准中完整性（Medium Integrity）运行（DXGI 采集带 GDI 自动回退）；M1.5 严格遵循 Windows UIPI 与 8 语言 UAC 识别，对管理员/UAC 窗口自动安全拒绝注入。',
        '在 Windows 11（v0.7.2+）上，260×44 悬浮灵动岛与 44×44 迷你圆球采用原生真透明合成（消除 DWM 亚克力底板与残影），在探针前即启用 WDA_EXCLUDEFROMCAPTURE 防止自捕获，并修复了 AB-BA 窗口死锁问题。',
        '在 Windows 11 上，460×280 独立审批窗通过 MsgApprovalWindowBounds 与 SafetyBroker 实时同步并停靠在安全角落。',
      ],
      tip: '可在「控制中心 → 诊断」或终端运行 dive-launcher.exe --doctor 一键检查 DXGI 采集与 Windows 凭据管理器状态。',
    },
    {
      id: 'linux-wayland',
      badge: 'Linux · Wayland（wlroots）与 X11',
      title: 'Wayland 全局快捷键、Portal 与系统密钥环',
      steps: [
        'Wayland 屏幕采集需要已安装 xdg-desktop-portal 及对应合成器后端（xdg-desktop-portal-gtk / kde / wlr / hyprland）并启用 PipeWire 服务。',
        '由于 Wayland 安全模型默认限制应用监听全局按键，建议通过桌面环境快捷键设置或 GlobalShortcuts Portal 绑定「按住说话 / 切换悬浮条」，或直接点击桌面悬浮 LiveBar 按钮。',
        '原生支持全部 8 种 wlroots 显示器旋转与翻转变换（0°/90°/180°/270° 及镜像），自动对齐透明白板画圈坐标。',
        '请确保桌面密钥环（GNOME Keyring / KWallet Secret Service）处于解锁状态，以便安全保存 BYOK API 密钥。',
      ],
      tip: '在终端运行 dive-launcher --doctor 可快速排查 GTK4/Vulkan、Portal/PipeWire 与 SO_PEERCRED IPC 状态。',
    },
  ],
  localPorts: {
    heading: '本地推理引擎端口与 127.0.0.1 回环连通性自检',
    intro:
      '在 100% 本地隐私模式下，Dive Makeup 仅与 127.0.0.1 本机回环通信。若本地模型未响应，请检查服务是否监听在对应端口并已加载视觉模型（如 Qwen3-VL 或 Gemma 4）：',
    columns: {
      backend: '本地引擎后端',
      port: '默认本机回环地址',
      verify: '快速自检命令',
      notes: '排查要点',
    },
    rows: [
      {
        backend: '内置受控 llama-server',
        port: '127.0.0.1（自动托管端口）',
        verifyCmd: '控制中心 → 本地引擎 → 运行状态',
        notes: '由 Dive Makeup 自动启停管理（支持 Thin 按需下载与 Bundled 预置 GGUF），无需手动命令行启动。',
      },
      {
        backend: 'Ollama',
        port: 'http://127.0.0.1:11434（支持自定义回环端口）',
        verifyCmd: 'curl http://127.0.0.1:11434/api/tags',
        notes: '确认已启动 ollama serve 并拉取视觉模型（如 ollama pull qwen3-vl:4b）。若使用自定义本机端口，请在「控制中心 → 本地引擎」配置 LocalLLM.OllamaBaseURL。',
      },
      {
        backend: 'LM Studio',
        port: 'http://127.0.0.1:1234（支持自定义回环端口）',
        verifyCmd: 'curl http://127.0.0.1:1234/v1/models',
        notes: '打开 LM Studio → Developer 面板，加载视觉 GGUF 模型后开启 Local Server。自定义端口可填写 LocalLLM.LMStudioBaseURL。',
      },
      {
        backend: 'AMD Lemonade Server',
        port: 'http://127.0.0.1:13305',
        verifyCmd: 'curl http://127.0.0.1:13305/api/v1/models',
        notes: '默认监听 13305 端口，适用于 Windows 与 Linux 平台的 AMD Ryzen CPU / GPU / NPU 本地加速。',
      },
      {
        backend: 'Apple Silicon oMLX',
        port: 'http://127.0.0.1:8000（或自定义端口）',
        verifyCmd: 'curl http://127.0.0.1:8000/v1/models',
        notes: '如使用自定义端口运行 oMLX，请在「控制中心 → 本地引擎」中填写精确的 127.0.0.1:<端口> 地址。',
      },
    ],
  },
  security: {
    badge: '负责任的安全披露',
    heading: '安全漏洞私密报告指引',
    body: '若你发现尚未修复的安全漏洞（特别是涉及 SafetyBroker 授权绕过、IPC 身份伪造、cmd/dive-approval 审批绕过、隐私硬底线失效或系统钥匙串凭据泄露），请切勿提交公开 GitHub Issue。',
    bullets: [
      '请优先通过 GitHub Private Security Advisories 私密提交，或发送加密/详细说明至 security@dive.makeup。',
      `报告中请注明 Dive Makeup 版本（例如 v${latestVersion}）、操作系统与 CPU 架构、最小复现步骤及受影响的安全不变量。`,
      '切勿在报告中附带真实 API 密钥、个人密码或未经打码的桌面截图。',
      '维护团队将在 48 小时内确认收到有效漏洞报告，并与报告人协调发布修复版本及致谢公告。',
    ],
    advisoryCta: '提交私密安全公告（GitHub）',
    emailCta: '发送至 security@dive.makeup',
  },
  matrix: {
    heading: `v${latestVersion} 版本与多平台支持矩阵`,
    intro: `当前稳定版本：Dive Makeup v${latestVersion}（Apache-2.0，OSI 认证开源，Go 1.27.5 CGO_ENABLED=0 + MyGo 原生 GPU）。`,
    columns: {
      platform: '操作系统',
      arch: '架构',
      channels: '官方分发渠道',
      status: '支持级别',
      permissions: '默认 M1 权限边界',
    },
    rows: [
      {
        platform: 'macOS 14+（含 macOS 26 Tahoe）',
        arch: 'arm64、amd64',
        channels: 'Mac App Store（沙盒版）· GitHub .dmg（公证版）',
        status: '完整原生（Metal）',
        permissions: '仅屏幕录制 + 可选麦克风（零辅助功能 / 输入监控）',
      },
      {
        platform: 'Windows 10（2004+）与 Windows 11',
        arch: 'amd64、arm64',
        channels: `Microsoft Store（${msStoreProductId}，MSIX）· GitHub .msix / -portable.zip`,
        status: '完整原生（Direct3D 11 + DXGI）',
        permissions: '中完整性 DXGI 采集 + 可选麦克风（UIPI 安全关闭）',
      },
      {
        platform: 'Linux（Wayland wlroots 与 X11）',
        arch: 'amd64、arm64',
        channels: 'GitHub .deb、.rpm、.pkg.tar.zst、.tar.gz · AUR divemakeup-bin',
        status: 'M4 完整原生（GTK4 / Vulkan）',
        permissions: 'XDG Portal / PipeWire 或 X11 采集 + SO_PEERCRED IPC',
      },
    ],
    footprintFootnote:
      '内存占用透明说明：「约 30 MB 内存」指标测量的是核心原生 M1 UI 进程（cmd/dive）的内存占用，不含用户按需启用的本地 GGUF 推理引擎（如 llama-server、Ollama、LM Studio、Lemonade 或 oMLX），后者实际内存/显存占用取决于所加载的本地模型参数量。',
  },
  privacyBanner: {
    title: '想了解隐私边界与第三方模型数据流向？',
    body: '查阅完整的零遥测声明、16 家 BYOK 第三方服务商披露表、100% 本地隐私模式及 Mac App Store / Microsoft Store 合规详情。',
    cta: '阅读隐私政策',
  },
};

const ZH_TW_SUPPORT: SupportPageCopy = {
  ...ZH_SUPPORT,
  metaTitle: '技術支援與故障排除 — Dive Makeup',
  metaDescription:
    `Dive Makeup v${latestVersion} 官方技術支援中心：macOS 14+ / macOS 26 權限指引、Microsoft Store 與 Windows 11 說明、CLI 訂閱橋接（Direct 版）、Ollama / LM Studio 自訂回環連接埠、Linux Wayland 快捷鍵與安全漏洞揭露。`,
  badge: '技術支援與說明中心',
  title: '技術支援與故障排除',
  subtitle:
    `提供系統權限設定、CLI 訂閱橋接排查、自訂本地推理回環位址、官方 GitHub 支援管道與 v${latestVersion} 平台支援矩陣。`,
  localeNotice:
    '本頁導覽與重點以正體中文呈現；下方完整排查清單與支援矩陣與簡體中文 / 英文正式版本保持同步。',
  channels: {
    issues: {
      title: 'GitHub Issues',
      badge: '主要問題追蹤',
      body: '回報 Bug、提出功能建議或附上脫敏診斷資訊（提交前請先移除個人資料與 API 金鑰）。',
      cta: '開啟 Issue',
    },
    discussions: {
      title: 'GitHub Discussions',
      badge: '社群問答交流',
      body: '討論工作流、比較 BYOK 雲端與本地視覺模型，並分享 MCP 2.0 整合設定。',
      cta: '前往社群討論',
    },
    docs: {
      title: '完整文件中心',
      badge: '指南與參考',
      body: '閱讀 M1 唯讀教學、M1.5 隔離審批、MCP 2.0 與 5 後端本地引擎的詳細教學。',
      cta: '閱讀文件',
    },
    email: {
      title: '官方支援信箱',
      badge: '商店合規與私密諮詢',
      body: '針對 Mac App Store / Microsoft Store 審核、無障礙或隱私諮詢，歡迎直接來信。',
      cta: '寄信至 support@dive.makeup',
    },
  },
  privacyBanner: {
    title: '想查看隱私邊界與第三方模型資料流向？',
    body: '閱讀完整的零遙測承諾、16 家 BYOK 供應商明細表、100% 本地隱私模式與商店合規說明。',
    cta: '閱讀隱私政策',
  },
};

function makeLocalizedFallbackSupport(
  overrides: Pick<
    SupportPageCopy,
    'metaTitle' | 'metaDescription' | 'badge' | 'title' | 'subtitle' | 'localeNotice' | 'troubleshootingHeading' | 'troubleshootingSubtitle' | 'privacyBanner'
  > & {
    channelTitles: { issues: string; discussions: string; docs: string; email: string };
    localPortsHeading: string;
    securityHeading: string;
    matrixHeading: string;
  },
): SupportPageCopy {
  return {
    ...EN_SUPPORT,
    metaTitle: overrides.metaTitle,
    metaDescription: overrides.metaDescription,
    badge: overrides.badge,
    title: overrides.title,
    subtitle: overrides.subtitle,
    localeNotice: overrides.localeNotice,
    channels: {
      issues: { ...EN_SUPPORT.channels.issues, title: overrides.channelTitles.issues },
      discussions: { ...EN_SUPPORT.channels.discussions, title: overrides.channelTitles.discussions },
      docs: { ...EN_SUPPORT.channels.docs, title: overrides.channelTitles.docs },
      email: { ...EN_SUPPORT.channels.email, title: overrides.channelTitles.email },
    },
    troubleshootingHeading: overrides.troubleshootingHeading,
    troubleshootingSubtitle: overrides.troubleshootingSubtitle,
    localPorts: {
      ...EN_SUPPORT.localPorts,
      heading: overrides.localPortsHeading,
    },
    security: {
      ...EN_SUPPORT.security,
      heading: overrides.securityHeading,
    },
    matrix: {
      ...EN_SUPPORT.matrix,
      heading: overrides.matrixHeading,
    },
    privacyBanner: overrides.privacyBanner,
  };
}

export const SUPPORT_PAGE_COPY: Record<SiteLocale, SupportPageCopy> = {
  en: EN_SUPPORT,
  zh: ZH_SUPPORT,
  'zh-tw': ZH_TW_SUPPORT,
  ja: makeLocalizedFallbackSupport({
    metaTitle: 'サポート＆トラブルシューティング — Dive Makeup',
    metaDescription:
      `Dive Makeup v${latestVersion} 公式サポート：macOS 14+/26 TCC 権限、Microsoft Store & Windows 11、CLI サブスクリプションブリッジ（Direct 版）、Ollama/LM Studio カスタム URL、Linux Wayland、GitHub Issues、セキュリティ報告。`,
    badge: 'サポート＆ヘルプセンター',
    title: 'サポート＆トラブルシューティング',
    subtitle:
      `OS 権限、CLI ブリッジ、カスタムローカル推論ポート、GitHub Issues / Discussions、セキュリティ報告手順、v${latestVersion} 対応プラットフォーム一覧をまとめています。`,
    localeNotice:
      '概要と見出しを日本語で案内しています。コマンド例やプラットフォーム別の詳細手順は下の英語リファレンスをご参照ください。',
    channelTitles: {
      issues: 'GitHub Issues（バグ報告）',
      discussions: 'GitHub Discussions（Q&A）',
      docs: 'ドキュメント (EN)',
      email: 'サポート窓口メール',
    },
    troubleshootingHeading: 'クイックトラブルシューティング',
    troubleshootingSubtitle:
      'macOS TCC 権限、Windows Store / SmartScreen、Linux Wayland のよくある解決手順です。',
    localPortsHeading: 'ローカル LLM エンジンポート＆ループバック確認',
    securityHeading: 'セキュリティ脆弱性の非公開報告',
    matrixHeading: `v${latestVersion} バージョン＆プラットフォーム対応表`,
    privacyBanner: {
      title: 'プライバシーとデータ送信先の詳細をお探しですか？',
      body: 'テレメトリゼロ宣言、16 社の BYOK プロバイダー表、100% ローカルモードおよびアプリストア準拠情報をご確認いただけます。',
      cta: 'プライバシーポリシーを見る',
    },
  }),
  de: makeLocalizedFallbackSupport({
    metaTitle: 'Support & Fehlerbehebung — Dive Makeup',
    metaDescription:
      `Offizieller Support für Dive Makeup v${latestVersion}: macOS 14+/26 TCC-Berechtigungen, Microsoft Store & Windows 11, CLI-Abo-Bridges (Direct-Builds), eigene Ollama/LM-Studio-Ports, Linux Wayland und Sicherheitsmeldungen.`,
    badge: 'Support & Hilfecenter',
    title: 'Support & Fehlerbehebung',
    subtitle:
      `Schnelle Hilfe zu OS-Berechtigungen, CLI-Abo-Bridges, eigenen Loopback-Ports, GitHub-Kanälen, Sicherheitsmeldungen und der v${latestVersion}-Plattformmatrix.`,
    localeNotice:
      'Übersicht und Kapitelüberschriften sind auf Deutsch; detaillierte Befehle und Plattform-Hinweise folgen direkt darunter auf Englisch.',
    channelTitles: {
      issues: 'GitHub Issues',
      discussions: 'GitHub Discussions',
      docs: 'Dokumentation (EN)',
      email: 'Direkter Support per E-Mail',
    },
    troubleshootingHeading: 'Schnelle Fehlerbehebung',
    troubleshootingSubtitle:
      'Hinweise zu macOS TCC, Microsoft Store / SmartScreen und Linux Wayland.',
    localPortsHeading: 'Lokale LLM-Engine-Ports & Loopback-Checks',
    securityHeading: 'Vertrauliche Meldung von Sicherheitslücken',
    matrixHeading: `Version v${latestVersion} & Plattform-Support-Matrix`,
    privacyBanner: {
      title: 'Suchst du Details zu Datenschutz & BYOK-Datenflüssen?',
      body: 'Lies unsere vollständige Null-Telemetrie-Zusage, die 16-Anbieter-Tabelle und die Store-Compliance-Hinweise.',
      cta: 'Datenschutzerklärung lesen',
    },
  }),
  ko: makeLocalizedFallbackSupport({
    metaTitle: '지원 및 문제 해결 — Dive Makeup',
    metaDescription:
      `Dive Makeup v${latestVersion} 공식 지원 센터: macOS 14+/26 TCC 권한, Microsoft Store 및 Windows 11, CLI 구독 브리지(Direct 빌드), Ollama/LM Studio 사용자 지정 포트, Linux Wayland, GitHub Issues 및 보안 제보.`,
    badge: '지원 및 도움말 센터',
    title: '지원 및 문제 해결',
    subtitle:
      `OS 권한, CLI 구독 브리지, 로컬 루프백 URL 점검, 공식 GitHub 채널, 보안 취약점 비공개 제보 절차 및 v${latestVersion} 플랫폼 지원 매트릭스를 제공합니다.`,
    localeNotice:
      '핵심 안내와 섹션 제목은 한국어로 제공되며, 세부 명령어 및 플랫폼별 상세 절차는 아래 영문 기술 가이드를 참고하세요.',
    channelTitles: {
      issues: 'GitHub Issues (버그 제보)',
      discussions: 'GitHub Discussions (Q&A)',
      docs: '문서 (EN)',
      email: '직접 지원 이메일',
    },
    troubleshootingHeading: '빠른 문제 해결',
    troubleshootingSubtitle:
      'macOS 화면 기록 권한, Windows Store / SmartScreen, Linux Wayland 점검 가이드입니다.',
    localPortsHeading: '로컬 LLM 엔진 포트 및 루프백 점검',
    securityHeading: '보안 취약점 비공개 제보 안내',
    matrixHeading: `v${latestVersion} 버전 및 플랫폼 지원 매트릭스`,
    privacyBanner: {
      title: '개인정보 보호 및 데이터 처리 기준이 궁금하신가요?',
      body: '텔레메트리 제로 약속, 16개 BYOK 공급자 데이터 흐름 표 및 앱 스토어 규정 준수 안내를 확인하세요.',
      cta: '개인정보 처리방침 보기',
    },
  }),
  es: makeLocalizedFallbackSupport({
    metaTitle: 'Soporte y solución de problemas — Dive Makeup',
    metaDescription:
      `Centro oficial de soporte de Dive Makeup v${latestVersion}: permisos TCC en macOS 14+/26, Microsoft Store y Windows 11, puentes CLI (Direct), puertos personalizados de Ollama/LM Studio, Linux Wayland y seguridad.`,
    badge: 'Centro de soporte y ayuda',
    title: 'Soporte y solución de problemas',
    subtitle:
      `Soluciones rápidas para permisos del sistema, puentes CLI, puertos locales personalizados, GitHub, divulgación responsable de seguridad y matriz de soporte v${latestVersion}.`,
    localeNotice:
      'Los encabezados y el resumen están en español; los pasos técnicos detallados y comandos de verificación aparecen a continuación en inglés.',
    channelTitles: {
      issues: 'GitHub Issues',
      discussions: 'GitHub Discussions',
      docs: 'Documentación (EN)',
      email: 'Correo de soporte directo',
    },
    troubleshootingHeading: 'Solución rápida de problemas',
    troubleshootingSubtitle:
      'Permisos macOS TCC, notas de Microsoft Store / SmartScreen y Linux Wayland.',
    localPortsHeading: 'Puertos de motores LLM locales y verificación loopback',
    securityHeading: 'Divulgación responsable de vulnerabilidades',
    matrixHeading: `Matriz de soporte de versiones (v${latestVersion}) y plataformas`,
    privacyBanner: {
      title: '¿Buscas los detalles de privacidad y proveedores BYOK?',
      body: 'Consulta nuestro compromiso de cero telemetría, la tabla de 16 proveedores BYOK y las notas de Mac App Store y Microsoft Store.',
      cta: 'Leer política de privacidad',
    },
  }),
  fr: makeLocalizedFallbackSupport({
    metaTitle: 'Support et dépannage — Dive Makeup',
    metaDescription:
      `Centre de support officiel Dive Makeup v${latestVersion} : permissions TCC macOS 14+/26, Microsoft Store et Windows 11, ponts CLI (Direct), ports Ollama/LM Studio personnalisés, Linux Wayland et sécurité.`,
    badge: 'Centre d’assistance et de dépannage',
    title: 'Support et dépannage',
    subtitle:
      `Solutions rapides pour les permissions OS, ponts CLI, URL loopback locales personnalisées, suivi GitHub, signalement de vulnérabilités et matrice de support v${latestVersion}.`,
    localeNotice:
      'Les rubriques principales et résumés sont en français ; les étapes techniques détaillées et commandes de diagnostic figurent ci-dessous en anglais.',
    channelTitles: {
      issues: 'GitHub Issues',
      discussions: 'GitHub Discussions',
      docs: 'Documentation (EN)',
      email: 'E-mail de support direct',
    },
    troubleshootingHeading: 'Dépannage rapide',
    troubleshootingSubtitle:
      'Permissions TCC macOS, Microsoft Store / SmartScreen et raccourcis Linux Wayland.',
    localPortsHeading: 'Ports des moteurs LLM locaux et vérifications loopback',
    securityHeading: 'Signalement confidentiel des vulnérabilités',
    matrixHeading: `Matrice de support v${latestVersion} et plateformes`,
    privacyBanner: {
      title: 'Vous cherchez les détails de confidentialité et BYOK ?',
      body: 'Consultez notre engagement zéro télémétrie, le tableau des 16 fournisseurs BYOK et la conformité App Store / Microsoft Store.',
      cta: 'Lire la politique de confidentialité',
    },
  }),
};
