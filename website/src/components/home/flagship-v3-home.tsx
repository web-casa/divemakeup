'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AltArrowDownIcon,
  CopyIcon,
  CopyCheckIcon,
  Microphone3Icon,
  StopCircleIcon,
} from '@/components/icons/solar';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { latestReleaseUrl, latestVersion } from '@/lib/shared';
import {
  SITE_LOCALE_META,
  type SiteLocale,
} from '@/lib/site-locales';
import { getHomeCopy } from '@/lib/home-i18n';

const MCP_SNIPPET = `{
  "mcpServers": {
    "dive-makeup": {
      "command": "dive-launcher",
      "args": ["--mcp-stdio"]
    }
  }
}`;

export function FlagshipV3Home({ locale }: { locale: SiteLocale }) {
  const copy = getHomeCopy(locale);
  const meta = SITE_LOCALE_META[locale];

  const [demoMode, setDemoMode] = useState<'tutor' | 'approval'>('tutor');
  const [activeTargetIdx, setActiveTargetIdx] = useState(0);
  const [armState, setArmState] = useState<'idle' | 'arming' | 'approved'>('idle');

  const [selectedStory, setSelectedStory] = useState(0);
  const [osTab, setOsTab] = useState<'macos' | 'windows' | 'linux'>('macos');
  const [copiedMcp, setCopiedMcp] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeTarget = copy.interactive.targets[activeTargetIdx] ?? copy.interactive.targets[0];
  const activeStory = copy.stories.items[selectedStory] ?? copy.stories.items[0];

  const resolveStorySrc = (
    key:
      | 'live-overlay'
      | 'onboarding-models'
      | 'models'
      | 'cli-bridge'
      | 'local-engine'
      | 'skills'
      | 'approval'
      | 'replay',
  ) => {
    switch (key) {
      case 'live-overlay':
        return `/screenshots/${locale}/task-panel-showcase.png`;
      case 'onboarding-models':
        return `/screenshots/${locale}/onboarding-models.png`;
      case 'models':
        return `/screenshots/${locale}/control-center-models.png`;
      case 'cli-bridge':
        return `/screenshots/${locale}/control-center-cli-bridge.png`;
      case 'local-engine':
        return `/screenshots/${locale}/control-center-local-engine.png`;
      case 'skills':
        return `/screenshots/${locale}/skills-practice.png`;
      case 'approval':
        return `/screenshots/${locale}/isolated-approval.png`;
      case 'replay':
        return `/screenshots/${locale}/replay-timeline.png`;
    }
  };

  const resolveCraftSrc = (key: 'decision' | 'privacy' | 'windows' | 'grounding') => {
    switch (key) {
      case 'decision':
        return `/screenshots/${locale}/control-center-decision.png`;
      case 'privacy':
        return `/screenshots/${locale}/control-center-privacy.png`;
      case 'windows':
        return `/screenshots/${meta.winScreenshotLocale}/windows-real-desktop.png`;
      case 'grounding':
        return `/screenshots/${locale}/control-center-grounding.png`;
    }
  };

  const handleArmApproval = () => {
    if (armState === 'approved') {
      setArmState('idle');
      return;
    }
    if (armState === 'arming') return;
    setArmState('arming');
    window.setTimeout(() => setArmState('approved'), 360);
  };

  const handleCopyMcp = () => {
    navigator.clipboard?.writeText(MCP_SNIPPET).catch(() => {});
    setCopiedMcp(true);
    window.setTimeout(() => setCopiedMcp(false), 1800);
  };

  return (
    <div className="min-h-screen bg-[#eceae4] text-[#141821] selection:bg-[#1b5cff]/18 selection:text-[#141821] dark:bg-[#12151c] dark:text-[#f2f4f8] dark:selection:bg-[#5b8eff]/30 dark:selection:text-white">
      <SiteHeader locale={locale} activePage="home" />

      {/* Hero — Nordic Sculpted Ceramic Gallery Stage (Light Limestone + Dark Obsidian Real macOS 14) */}
      <section className="ceramic-hero-surface relative overflow-hidden px-5 pt-14 pb-8 sm:px-6 sm:pt-20">
        <div className="relative mx-auto max-w-[1100px]">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-[clamp(2.55rem,6.2vw,4.85rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-[#141821] dark:text-[#f4f6fa]">
              {copy.hero.line1}
              <br />
              <span className="text-[#1b5cff] dark:text-[#6e9eff]">{copy.hero.line2}</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-balance text-[16.5px] leading-[1.68] text-[#4e5666] sm:text-[17.5px] dark:text-[#a2abc0]">
              {copy.hero.subtitle}
            </p>

            {/* Primary OS Download Buttons — Klein Cobalt Primary + Pearl Ceramic Secondary */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={latestReleaseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-13.5 items-center gap-3 rounded-2xl bg-[#1b5cff] px-6.5 text-left text-white shadow-[0_14px_30px_-12px_rgba(27,92,255,0.52)] transition hover:bg-[#1449d6] dark:bg-[#2563eb] dark:hover:bg-[#3b76ff]"
              >
                <span className="flex flex-col leading-tight">
                  <span className="text-[10.5px] font-medium text-blue-100/90">
                    {copy.hero.macTop}
                  </span>
                  <span className="text-[15px] font-semibold">{copy.hero.macMain}</span>
                </span>
              </a>
              <a
                href={latestReleaseUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-13.5 items-center gap-3 rounded-2xl border border-[#cfc9be] bg-[#f8f7f4] px-6.5 text-left text-[#141821] shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_10px_24px_-16px_rgba(20,24,33,0.2)] transition hover:border-[#1b5cff]/45 hover:bg-[#fcfbf9] dark:border-[#2e3647] dark:bg-[#1b202b] dark:text-[#f2f4f8] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:border-[#5b8eff]/60 dark:hover:bg-[#222836]"
              >
                <span className="flex flex-col leading-tight">
                  <span className="text-[10.5px] font-medium text-[#5e6678] dark:text-[#9ba4b5]">
                    {copy.hero.winTop}
                  </span>
                  <span className="text-[15px] font-semibold">{copy.hero.winMain}</span>
                </span>
              </a>
            </div>

            <div className="mt-4.5 text-[13px] font-medium text-[#5f6778] tabular-nums dark:text-[#8c96aa]">
              {copy.hero.meta}
            </div>
          </div>

          {/* Light Mode: 3-Window Fanned Sculpted Ceramic Product Stage */}
          <div className="relative mx-auto mt-14 max-w-[1040px] pt-2 dark:hidden">
            <div className="grid items-end gap-4 md:grid-cols-12">
              <div className="hidden md:col-span-3 md:block">
                <div className="-mr-10 origin-bottom-right -rotate-3 overflow-hidden rounded-2xl border border-[#d3cfc6] bg-[#f8f7f4] shadow-[0_24px_60px_-24px_rgba(20,24,33,0.22)]">
                  <img
                    src={`/screenshots/cutouts/${locale}/onboarding-welcome.png`}
                    alt={copy.hero.windowLeftAlt}
                    className="w-full object-cover"
                  />
                </div>
              </div>

              <div className="relative z-10 md:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#ccc7bd] bg-[#f8f7f4] shadow-[0_34px_82px_-26px_rgba(20,24,33,0.26)]">
                  <img
                    src={`/screenshots/cutouts/${locale}/control-center-models.png`}
                    alt={copy.hero.windowCenterAlt}
                    className="w-full object-cover"
                  />
                </div>
              </div>

              <div className="hidden md:col-span-3 md:block">
                <div className="-ml-10 origin-bottom-left rotate-3 overflow-hidden rounded-2xl border border-[#d3cfc6] bg-[#f8f7f4] shadow-[0_24px_60px_-24px_rgba(20,24,33,0.22)]">
                  <img
                    src={`/screenshots/cutouts/${locale}/control-center-permissions.png`}
                    alt={copy.hero.windowRightAlt}
                    className="w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#eceae4] via-[#eceae4]/80 to-transparent"
            />
          </div>

          {/* Dark Mode: Real macOS 14 Obsidian Ceramic Desktop Showcase */}
          <div className="relative mx-auto mt-14 hidden max-w-[960px] pt-2 dark:block">
            <div className="bezel-outer">
              <div className="bezel-inner overflow-hidden">
                <img
                  src={`/screenshots/${locale}/macos-dark-desktop.png`}
                  alt={copy.hero.windowCenterAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#12151c] via-[#12151c]/75 to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Calm Ecosystem Strip */}
      <section className="px-6 py-10 text-center">
        <p className="text-[13px] font-medium text-[#687080] dark:text-[#7c8599]">
          {copy.ecosystemLabel}
        </p>
        <div className="mx-auto mt-5 flex max-w-5xl flex-wrap items-center justify-center gap-x-7 gap-y-3 font-display text-[16.5px] font-semibold tracking-tight text-[#5a6272] dark:text-[#8f99ad]">
          <span>Qwen3.8 Omni</span>
          <span>Gemini 4 Live</span>
          <span>OpenAI Realtime &amp; Responses</span>
          <span>Doubao-Seed-Realtime</span>
          <span>MOSS (Nex-N2.6)</span>
          <span>OpenCode Go</span>
          <span>Ollama / LM Studio / oMLX</span>
          <span>llama-server</span>
          <span>SenseVoice-Small</span>
          <span>Cloudflare Clef</span>
          <span>Claude MCP</span>
        </div>
      </section>

      {/* Nordic Editorial Quote Statement */}
      <section className="px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="ceramic-card mx-auto flex h-12 w-12 items-center justify-center rounded-2xl font-serif text-3xl font-bold text-[#1b5cff] dark:text-[#7aa8ff]">
            “
          </div>
          <p className="mt-7 text-balance text-[clamp(1.85rem,4.1vw,3.05rem)] leading-[1.2] font-semibold tracking-[-0.028em] text-[#141821] dark:text-[#f2f4f8]">
            {copy.quote.strong}{' '}
            <span className="text-[#6d7585] dark:text-[#7e889c]">{copy.quote.muted}</span>
          </p>
        </div>
      </section>

      {/* Interactive Live Whiteboard & M1.5 Approval Playground */}
      <section id="live-demo" className="px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-[1060px]">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-balance text-[clamp(1.95rem,4.1vw,3.05rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#141821] dark:text-[#f2f4f8]">
                {copy.interactive.title}
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.68] text-[#4e5666] dark:text-[#9ba4b5]">
                {copy.interactive.subtitle}
              </p>
            </div>
            <div className="ceramic-tray inline-flex shrink-0 rounded-full p-1">
              <button
                type="button"
                onClick={() => setDemoMode('tutor')}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                  demoMode === 'tutor'
                    ? 'bg-[#1b5cff] text-white shadow-xs dark:bg-[#2563eb]'
                    : 'text-[#4e5666] hover:text-[#141821] dark:text-[#9ba4b5] dark:hover:text-white'
                }`}
              >
                {copy.interactive.modeTutor}
              </button>
              <button
                type="button"
                onClick={() => setDemoMode('approval')}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                  demoMode === 'approval'
                    ? 'bg-[#141821] text-[#f8f7f4] shadow-xs dark:bg-[#f2f4f8] dark:text-[#12151c]'
                    : 'text-[#4e5666] hover:text-[#141821] dark:text-[#9ba4b5] dark:hover:text-white'
                }`}
              >
                {copy.interactive.modeApproval}
              </button>
            </div>
          </div>

          <div className="ceramic-tray stage-canvas-grid mt-8 overflow-hidden rounded-[32px] p-5 sm:p-8">
            {/* Simulated v0.10.0 3-State Sculpted Ceramic Floating Island */}
            <div className="island-glass mx-auto mb-6 flex max-w-[500px] flex-wrap items-center justify-between gap-3 rounded-full px-3.5 py-2">
              <div className="flex items-center gap-2.5">
                {/* 6-Dot Tactile Drag Handle */}
                <span
                  aria-hidden="true"
                  className="grid grid-cols-2 gap-[3px] px-1 opacity-45"
                >
                  <span className="h-1 w-1 rounded-full bg-[#141821] dark:bg-[#cbd5e1]" />
                  <span className="h-1 w-1 rounded-full bg-[#141821] dark:bg-[#cbd5e1]" />
                  <span className="h-1 w-1 rounded-full bg-[#141821] dark:bg-[#cbd5e1]" />
                  <span className="h-1 w-1 rounded-full bg-[#141821] dark:bg-[#cbd5e1]" />
                  <span className="h-1 w-1 rounded-full bg-[#141821] dark:bg-[#cbd5e1]" />
                  <span className="h-1 w-1 rounded-full bg-[#141821] dark:bg-[#cbd5e1]" />
                </span>
                {/* Calm Cobalt Mascot Orb */}
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1b5cff] text-white shadow-[0_6px_14px_-6px_rgba(27,92,255,0.75)] dark:bg-[#2563eb]">
                  <span className="flex gap-1">
                    <span className="h-1 w-1 rounded-full bg-white" />
                    <span className="h-1 w-1 rounded-full bg-white" />
                  </span>
                </span>
                <span className="rounded-full bg-[#e3f3eb] px-2.5 py-0.5 text-[11px] font-semibold text-[#157a50] dark:bg-[#133327] dark:text-[#6ee7b7]">
                  {demoMode === 'tutor' ? 'M1' : 'M1.5'}
                </span>
                <span className="text-[13px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                  {copy.interactive.liveBarStatus}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1b5cff] px-3 py-1 text-[11.5px] font-semibold text-white dark:bg-[#2563eb]">
                  <Microphone3Icon size={13} />
                  <span>{copy.interactive.liveBarPtt}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-rose-300/80 bg-rose-50 px-2.5 py-1 text-[11.5px] font-semibold text-rose-700 dark:border-rose-900/80 dark:bg-rose-950/60 dark:text-rose-300">
                  <StopCircleIcon size={13} />
                  <span>{copy.interactive.liveBarStop}</span>
                </span>
              </div>
            </div>

            {demoMode === 'tutor' ? (
              <div className="ceramic-card mx-auto max-w-[820px] rounded-[24px] p-5 sm:p-7">
                <div className="mb-4 flex items-center justify-between border-b border-[#e2ded6] pb-3 dark:border-[#2a3140]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                  </div>
                  <span className="font-mono text-[11.5px] text-[#6b7384] dark:text-[#848ea3]">
                    Whiteboard DSL v2 · 60fps Click-Through Overlay
                  </span>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-3">
                  {copy.interactive.targets.map((target, idx) => {
                    const active = idx === activeTargetIdx;
                    return (
                      <button
                        key={target.id}
                        type="button"
                        onClick={() => setActiveTargetIdx(idx)}
                        className={`relative rounded-2xl border p-4 text-left transition ${
                          active
                            ? 'border-[#1b5cff] bg-[#edf2ff] ring-2 ring-[#1b5cff]/20 dark:border-[#5b8eff] dark:bg-[#192642] dark:ring-[#5b8eff]/25'
                            : 'border-[#dad6cd] bg-[#f2f0ea] hover:border-[#c6c1b7] hover:bg-[#faf9f6] dark:border-[#2a3140] dark:bg-[#161a24] dark:hover:border-[#394256] dark:hover:bg-[#1f2533]'
                        }`}
                      >
                        {active && (
                          <span className="absolute -top-3 right-3 rounded-full bg-[#1b5cff] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm dark:bg-[#3b76ff]">
                            {target.badge}
                          </span>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-semibold text-[#687080] tabular-nums dark:text-[#848ea3]">
                            0{idx + 1}
                          </span>
                          <span
                            className={`h-4.5 w-4.5 rounded-full border-2 transition ${
                              active
                                ? 'border-[#1b5cff] bg-[#dbe7ff] ring-4 ring-[#1b5cff]/20 dark:border-[#7aa8ff] dark:bg-[#1d315c]'
                                : 'border-[#c8c3b8] bg-[#f8f7f4] dark:border-[#394256] dark:bg-[#1b202b]'
                            }`}
                          />
                        </div>
                        <div className="mt-3 text-[14.5px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                          {target.label}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#e0dcd3] bg-[#efede7] px-4 py-3.5 sm:flex-row sm:items-center dark:border-[#2a3140] dark:bg-[#151923]">
                  <p className="text-[14px] font-medium text-[#1f2533] dark:text-[#dce2ee]">
                    {activeTarget.transcript}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTargetIdx((prev) => (prev + 1) % copy.interactive.targets.length)
                    }
                    className="shrink-0 rounded-full border border-[#d3cfc6] bg-[#f8f7f4] px-3.5 py-1.5 text-[12px] font-semibold text-[#1b5cff] shadow-xs transition hover:border-[#1b5cff]/45 hover:bg-[#edf2ff] dark:border-[#2e3647] dark:bg-[#1b202b] dark:text-[#7aa8ff] dark:hover:border-[#5b8eff]/60"
                  >
                    Next →
                  </button>
                </div>
              </div>
            ) : (
              <div className="ceramic-card mx-auto max-w-[640px] rounded-[24px] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-amber-100/90 px-3 py-1 font-mono text-[11px] font-semibold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                    Gate 3 · Isolated Process
                  </span>
                  <span className="font-mono text-[11.5px] text-[#687080] dark:text-[#848ea3]">
                    HMAC-SHA256
                  </span>
                </div>
                <h3 className="mt-3 text-[19px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                  {copy.interactive.approvalCard.title}
                </h3>
                <div className="mt-3 rounded-2xl border border-[#e0dcd3] bg-[#efede7] p-4 dark:border-[#2a3140] dark:bg-[#151923]">
                  <div className="text-[15px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                    {copy.interactive.approvalCard.action}
                  </div>
                  <div className="mt-1 font-mono text-[12px] text-[#5c6475] dark:text-[#949eb3]">
                    {copy.interactive.approvalCard.target}
                  </div>
                </div>
                <p className="mt-3 text-[13.5px] text-[#4e5666] dark:text-[#9ba4b5]">
                  {copy.interactive.approvalCard.gateNote}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleArmApproval}
                    className={`rounded-full px-5 py-2.5 text-[13.5px] font-semibold text-white transition ${
                      armState === 'approved'
                        ? 'bg-emerald-600 hover:bg-emerald-700'
                        : armState === 'arming'
                          ? 'bg-amber-500'
                          : 'bg-[#1b5cff] hover:bg-[#1449d6] dark:bg-[#2563eb] dark:hover:bg-[#3b76ff]'
                    }`}
                  >
                    {armState === 'idle' && copy.interactive.approvalCard.idleBtn}
                    {armState === 'arming' && copy.interactive.approvalCard.armingBtn}
                    {armState === 'approved' && copy.interactive.approvalCard.approvedBtn}
                  </button>
                </div>
                <p className="mt-4 border-t border-[#e2ded6] pt-3 text-[12.5px] text-[#687080] dark:border-[#2a3140] dark:text-[#848ea3]">
                  {copy.interactive.approvalCard.stopNotice}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive 8-Chapter v0.10.0 Session Showcase with Real macOS 14 Captures */}
      <section id="how" className="px-5 py-16 sm:px-6 sm:py-22">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="max-w-2xl text-balance text-[clamp(2rem,4.4vw,3.3rem)] leading-[1.08] font-semibold tracking-[-0.032em] text-[#141821] dark:text-[#f2f4f8]">
            {copy.stories.title}
          </h2>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-2 lg:col-span-5">
              {copy.stories.items.map((ch, idx) => {
                const active = idx === selectedStory;
                const hasDarkVariant = ch.plateKey === 'models';
                return (
                  <button
                    key={ch.id}
                    type="button"
                    aria-expanded={active}
                    onClick={() => setSelectedStory(idx)}
                    className={`w-full rounded-2xl px-5 text-left transition ${
                      active
                        ? 'ceramic-card py-4.5'
                        : 'py-3.5 hover:bg-[#e5e2da]/75 dark:hover:bg-[#181d27]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: active ? '#1b5cff' : '#b7b2a8' }}
                      />
                      <h3
                        className={`text-[16.5px] font-semibold tracking-tight ${
                          active
                            ? 'text-[#141821] dark:text-[#f2f4f8]'
                            : 'text-[#444c5c] dark:text-[#a2abc0]'
                        }`}
                      >
                        {ch.title}
                      </h3>
                    </div>
                    {active && (
                      <>
                        <p className="mt-2.5 pl-5.5 text-[14px] leading-[1.68] text-[#4e5666] dark:text-[#9ba4b5]">
                          {ch.body}
                        </p>
                        <div className="mt-4 overflow-hidden rounded-2xl border border-[#d3cfc6] bg-[#eceae4] p-2 lg:hidden dark:border-[#2a3140] dark:bg-[#131720]">
                          <img
                            src={resolveStorySrc(ch.plateKey)}
                            alt={ch.plateLabel}
                            className={`aspect-[16/10] w-full rounded-xl object-cover ${
                              hasDarkVariant ? 'dark:hidden' : ''
                            }`}
                          />
                          {hasDarkVariant && (
                            <img
                              src={`/screenshots/${locale}/macos-dark-desktop.png`}
                              alt={ch.plateLabel}
                              className="hidden aspect-[16/10] w-full rounded-xl object-cover dark:block"
                            />
                          )}
                          <div className="mt-2 flex items-center justify-between px-1 text-[12px] text-[#5a6272] dark:text-[#8c96aa]">
                            <span className="font-semibold text-[#141821] dark:text-[#f2f4f8]">
                              {ch.plateLabel}
                            </span>
                            <span className="font-mono text-[11px] tabular-nums">
                              v{latestVersion} · {meta.nativeLabel}
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:sticky lg:top-24 lg:col-span-7 lg:block">
              <div className="bezel-outer">
                <div className="bezel-inner p-3 sm:p-4">
                  <img
                    src={resolveStorySrc(activeStory.plateKey)}
                    alt={activeStory.plateLabel}
                    className={`aspect-[16/10] w-full rounded-[14px] object-cover shadow-[0_18px_46px_-24px_rgba(20,24,33,0.22)] ${
                      activeStory.plateKey === 'models' ? 'dark:hidden' : ''
                    }`}
                  />
                  {activeStory.plateKey === 'models' && (
                    <img
                      src={`/screenshots/${locale}/macos-dark-desktop.png`}
                      alt={activeStory.plateLabel}
                      className="hidden aspect-[16/10] w-full rounded-[14px] object-cover shadow-[0_18px_46px_-24px_rgba(0,0,0,0.6)] dark:block"
                    />
                  )}
                  <div className="mt-3 flex items-center justify-between px-1.5 text-[13px] text-[#5a6272] dark:text-[#9ba4b5]">
                    <span className="font-semibold text-[#141821] dark:text-[#f2f4f8]">
                      {activeStory.plateLabel}
                    </span>
                    <span className="font-mono text-xs tabular-nums">
                      v{latestVersion} · {meta.nativeLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Craft Bento Cards — Cohesive Nordic Sculpted Ceramic + Klein Cobalt */}
      <section id="craft" className="px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="max-w-2xl text-balance text-[clamp(2rem,4.3vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.032em] text-[#141821] dark:text-[#f2f4f8]">
            {copy.craft.title}
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {copy.craft.cards.map((card, idx) => {
              const isCobalt = idx === 1;
              const surfaceClass =
                idx === 0
                  ? 'ceramic-card'
                  : idx === 1
                    ? 'border border-[#1449d6] bg-[#1b5cff] text-white shadow-[0_24px_56px_-26px_rgba(27,92,255,0.48)] dark:border-[#3b76ff]/60 dark:bg-[#194ad4]'
                    : idx === 2
                      ? 'border border-[#d3cfc6] bg-[#e4e1d9] dark:border-[#2a3140] dark:bg-[#181d27]'
                      : 'border border-[#d3cfc6] bg-[#f4f2ec] shadow-[inset_0_1px_0_rgba(255,255,255,0.88)] dark:border-[#2c3445] dark:bg-[#1f2533] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]';

              const badgeClass =
                idx === 0
                  ? 'bg-[#1b5cff] text-white dark:bg-[#2563eb]'
                  : idx === 1
                    ? 'bg-[#f8f7f4] text-[#141821]'
                    : idx === 2
                      ? 'border border-[#d3cfc6] bg-[#f8f7f4] text-[#141821] dark:border-[#2e3647] dark:bg-[#222836] dark:text-[#e5eaf3]'
                      : 'bg-[#141821] text-[#f8f7f4] dark:bg-[#5b8eff] dark:text-[#0c1220]';

              return (
                <div key={card.plateKey} className={`overflow-hidden rounded-[28px] p-7 sm:p-8 ${surfaceClass}`}>
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass}`}>
                    {card.badge}
                  </span>
                  <h3
                    className={`mt-4 text-[22px] font-semibold tracking-tight sm:text-[24px] ${
                      isCobalt ? 'text-white' : 'text-[#141821] dark:text-[#f2f4f8]'
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`mt-2 text-[14.5px] leading-relaxed ${
                      isCobalt ? 'text-blue-100/95' : 'text-[#4e5666] dark:text-[#9ba4b5]'
                    }`}
                  >
                    {card.body}
                  </p>
                  <div
                    className={`mt-6 overflow-hidden rounded-2xl p-2 ${
                      isCobalt
                        ? 'bg-white/15 backdrop-blur'
                        : 'border border-[#d9d5cc] bg-[#fcfbf9] shadow-xs dark:border-[#2b3242] dark:bg-[#12151c]'
                    }`}
                  >
                    <img
                      src={resolveCraftSrc(card.plateKey)}
                      alt={card.alt}
                      className="aspect-[16/10] w-full rounded-xl object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean Skydive vs Dive Makeup Comparison Table */}
      <section id="compare" className="px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-[1060px]">
          <div className="max-w-2xl">
            <h2 className="text-balance text-[clamp(1.95rem,4.1vw,3.05rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#141821] dark:text-[#f2f4f8]">
              {copy.compare.title}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#4e5666] dark:text-[#9ba4b5]">
              {copy.compare.subtitle}
            </p>
          </div>

          <div className="ceramic-card mt-10 overflow-x-auto rounded-[26px]">
            <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#dad6cd] bg-[#efede7] dark:border-[#2a3140] dark:bg-[#161a24]">
                  <th className="px-6 py-4 font-semibold text-[#5a6272] dark:text-[#9ba4b5]">
                    {copy.compare.colDim}
                  </th>
                  <th className="px-6 py-4 font-semibold text-[#5a6272] dark:text-[#9ba4b5]">
                    {copy.compare.colClosed}
                  </th>
                  <th className="bg-[#e6eeff]/85 px-6 py-4 font-semibold text-[#1b5cff] dark:bg-[#1a2744] dark:text-[#89b4ff]">
                    {copy.compare.colDive}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2ded6] dark:divide-[#262d3c]">
                {copy.compare.rows.map(([dim, closed, dive]) => (
                  <tr key={dim}>
                    <td className="px-6 py-4 font-semibold text-[#141821] dark:text-[#f2f4f8]">
                      {dim}
                    </td>
                    <td className="px-6 py-4 text-[#5a6272] dark:text-[#9ba4b5]">{closed}</td>
                    <td className="bg-[#edf2ff]/55 px-6 py-4 font-medium text-[#141821] dark:bg-[#172138]/70 dark:text-[#eef3ff]">
                      {dive}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Platform Download & MCP 2.0 One-Click Copy Band */}
      <section id="platforms" className="px-5 py-18 sm:px-6">
        <div className="ceramic-card mx-auto max-w-[1060px] rounded-[36px] p-7 sm:p-12">
          <div className="text-center">
            <h2 className="text-balance text-[clamp(1.95rem,4vw,3.05rem)] font-semibold tracking-[-0.03em] text-[#141821] dark:text-[#f2f4f8]">
              {copy.downloads.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] text-[#4e5666] dark:text-[#9ba4b5]">
              {copy.downloads.subtitle}
            </p>

            <div className="ceramic-tray mt-6 inline-flex rounded-full p-1">
              {(
                [
                  ['macos', 'macOS 14+'],
                  ['windows', 'Windows 10/11'],
                  ['linux', 'Linux'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setOsTab(k)}
                  className={`rounded-full px-4 py-1.5 text-[13.5px] font-semibold transition ${
                    osTab === k
                      ? 'bg-[#1b5cff] text-white shadow-xs dark:bg-[#2563eb]'
                      : 'text-[#4e5666] hover:text-[#141821] dark:text-[#9ba4b5] dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <p className="mx-auto mt-5 max-w-lg text-[14.5px] text-[#4e5666] dark:text-[#9ba4b5]">
              {copy.downloads.osDesc[osTab]}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={latestReleaseUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#1b5cff] px-7 py-3 text-[14.5px] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(27,92,255,0.5)] transition hover:bg-[#1449d6] dark:bg-[#2563eb] dark:hover:bg-[#3b76ff]"
              >
                {copy.downloads.downloadBtn}
              </a>
              <Link
                href={meta.docsHref}
                className="rounded-full border border-[#cfc9be] bg-[#eceae4] px-7 py-3 text-[14.5px] font-semibold text-[#141821] transition hover:border-[#1b5cff]/45 hover:bg-[#f4f2ec] dark:border-[#2e3647] dark:bg-[#222836] dark:text-[#f2f4f8] dark:hover:border-[#5b8eff]/60"
              >
                {copy.downloads.docsBtn}
              </Link>
            </div>
          </div>

          {/* Crisp MCP 2.0 Copy Card */}
          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-[#d5d1c8] bg-[#efede7] p-5 dark:border-[#2a3140] dark:bg-[#131720]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dad6cd] pb-3 dark:border-[#262d3c]">
              <span className="text-[13px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                {copy.downloads.mcpLabel}
              </span>
              <button
                type="button"
                onClick={handleCopyMcp}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#e6eeff] px-3 py-1 text-[12px] font-semibold text-[#1b5cff] transition hover:bg-[#d8e5ff] dark:bg-[#1d2b4a] dark:text-[#89b4ff] dark:hover:bg-[#24365c]"
              >
                {copiedMcp ? <CopyCheckIcon size={14} /> : <CopyIcon size={14} />}
                <span>{copiedMcp ? copy.downloads.copiedBtn : copy.downloads.copyBtn}</span>
              </button>
            </div>
            <pre className="mt-3 overflow-x-auto font-mono text-[12.5px] leading-relaxed text-[#2c3340] dark:text-[#cbd5e1]">
              <code>{MCP_SNIPPET}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Minimalist FAQ Accordion */}
      <section className="px-5 py-18 sm:px-6">
        <div className="mx-auto max-w-[820px]">
          <h2 className="text-center text-balance text-[clamp(1.9rem,3.8vw,2.75rem)] font-semibold tracking-[-0.03em] text-[#141821] dark:text-[#f2f4f8]">
            {copy.faq.title}
          </h2>
          <div className="mt-10 divide-y divide-[#d5d1c8] border-y border-[#d5d1c8] dark:divide-[#262d3c] dark:border-[#262d3c]">
            {copy.faq.items.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-1 text-left text-[16px] font-semibold text-[#141821] dark:text-[#f2f4f8]"
                  >
                    <span>{item.q}</span>
                    <AltArrowDownIcon
                      size={18}
                      className={`shrink-0 text-[#687080] transition-transform dark:text-[#848ea3] ${open ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {open && (
                    <p className="mt-2.5 pr-8 text-[14.5px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SiteFooter locale={locale} activePage="home" />
    </div>
  );
}
