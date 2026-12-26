'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AltArrowDownIcon,
  ArrowRightUpIcon,
  CheckCircleIcon,
  CopyCheckIcon,
  CopyIcon,
  DownloadMinimalisticIcon,
  EyeScanIcon,
} from '@/components/icons/solar';
import type {
  SkillSourceKind,
  SkillsDetailUiCopy,
} from '@/lib/skills-i18n-types';
import type { LocalizedSkillDetailStep } from '@/lib/skills-registry';

const OS_ORDER = ['darwin', 'windows', 'linux'] as const;
const OS_LABELS: Record<string, string> = {
  darwin: 'macOS',
  windows: 'Windows',
  linux: 'Linux',
};

function sortOsCodes(osList: string[]): string[] {
  return [...osList].sort((a, b) => {
    const ia = OS_ORDER.indexOf(a as (typeof OS_ORDER)[number]);
    const ib = OS_ORDER.indexOf(b as (typeof OS_ORDER)[number]);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
}

function getManualSkillsDir(osCode: string, slug: string): string {
  if (osCode === 'windows') {
    return `%APPDATA%\\Dive Makeup\\skills\\${slug}\\`;
  }
  if (osCode === 'linux') {
    return `~/.config/dive-makeup/skills/${slug}/`;
  }
  return `~/Library/Application Support/Dive Makeup/skills/${slug}/`;
}

function getManualInstallCommand(osCode: string, slug: string, remoteSkillUrl: string): string {
  if (osCode === 'windows') {
    return `New-Item -ItemType Directory -Force "$env:APPDATA\\Dive Makeup\\skills\\${slug}" | Out-Null; Invoke-WebRequest -Uri "${remoteSkillUrl}" -OutFile "$env:APPDATA\\Dive Makeup\\skills\\${slug}\\SKILL.md"`;
  }
  const targetDir =
    osCode === 'linux'
      ? `$HOME/.config/dive-makeup/skills/${slug}`
      : `$HOME/Library/Application Support/Dive Makeup/skills/${slug}`;
  return `mkdir -p "${targetDir}" && curl -fsSL "${remoteSkillUrl}" -o "${targetDir}/SKILL.md"`;
}

function useCopyState() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (key: string, value: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    }
  };

  return { copiedKey, copyText };
}

export function SkillHeroActions({
  slug,
  skillMdHref,
  copySkillIdLabel,
  copiedSkillIdLabel,
  downloadSkillLabel,
  viewRawLabel,
}: {
  slug: string;
  skillMdHref: string;
  copySkillIdLabel: string;
  copiedSkillIdLabel: string;
  downloadSkillLabel: string;
  viewRawLabel: string;
}) {
  const { copiedKey, copyText } = useCopyState();
  const isCopied = copiedKey === 'id';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => copyText('id', slug)}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1b5cff] px-6 text-[14.5px] font-semibold text-white transition hover:bg-[#1449d6] dark:bg-[#2563eb] dark:hover:bg-[#3b76ff]"
      >
        {isCopied ? <CopyCheckIcon size={17} /> : <CopyIcon size={17} />}
        <span>{isCopied ? copiedSkillIdLabel : copySkillIdLabel}</span>
      </button>

      <a
        href={skillMdHref}
        download={`${slug}-SKILL.md`}
        className="inline-flex h-12 items-center gap-2 rounded-full border border-[#cfc9be] bg-[#f8f7f4] px-6 text-[14.5px] font-semibold text-[#141821] transition hover:border-[#1b5cff]/45 hover:bg-[#fcfbf9] dark:border-[#2e3647] dark:bg-[#222836] dark:text-[#f2f4f8] dark:hover:border-[#5b8eff]/60"
      >
        <DownloadMinimalisticIcon size={17} />
        <span>{downloadSkillLabel}</span>
      </a>

      <a
        href={skillMdHref}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-12 items-center gap-1 rounded-full px-3 text-[14px] font-semibold text-[#4e5666] transition hover:text-[#1b5cff] dark:text-[#9ba4b5] dark:hover:text-[#7aa8ff]"
      >
        <span>{viewRawLabel}</span>
        <ArrowRightUpIcon size={14} />
      </a>
    </div>
  );
}

export function SkillTriggerPromptBox({
  label,
  prompt,
  copyPromptLabel,
  copiedPromptLabel,
}: {
  label: string;
  prompt: string;
  copyPromptLabel: string;
  copiedPromptLabel: string;
}) {
  const { copiedKey, copyText } = useCopyState();
  const isCopied = copiedKey === 'prompt';

  return (
    <div className="ceramic-card mt-5 rounded-[20px] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-[#1b5cff] dark:text-[#7aa8ff]">
          {label}
        </span>
        <button
          type="button"
          onClick={() => copyText('prompt', prompt)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#efede7] px-3 py-1 text-[13.5px] font-medium text-[#141821] transition hover:bg-[#e4e1d9] dark:bg-[#151923] dark:text-[#f2f4f8] dark:hover:bg-[#222836]"
        >
          {isCopied ? <CopyCheckIcon size={14} /> : <CopyIcon size={14} />}
          <span>{isCopied ? copiedPromptLabel : copyPromptLabel}</span>
        </button>
      </div>
      <p className="mt-2.5 text-[15.5px] leading-[1.6] font-medium text-[#141821] dark:text-[#f2f4f8]">
        “{prompt}”
      </p>
    </div>
  );
}

interface SkillWalkthroughAndInstallProps {
  slug: string;
  version: string;
  sourceKind: SkillSourceKind;
  supportedOs: string[];
  steps: Array<
    LocalizedSkillDetailStep & {
      id: string;
      cueKind: 'spotlight' | 'ghost_cursor' | 'step_card' | 'callout';
    }
  >;
  remoteSkillUrl: string;
  latestReleaseUrl: string;
  getAppLabel: string;
  docsHref: string;
  docsLabel: string;
  labels: Pick<
    SkillsDetailUiCopy,
    | 'walkthroughHeading'
    | 'walkthroughSubtitle'
    | 'osHintLabel'
    | 'visualCueLabel'
    | 'verifyLabel'
    | 'shortcutLabel'
    | 'cueKindLabels'
    | 'installHeading'
    | 'starterReadyTitle'
    | 'starterReadyBody'
    | 'installTabApp'
    | 'installTabManual'
    | 'appInstallSteps'
    | 'manualInstallIntro'
    | 'manualInstallPathLabel'
    | 'copyCommandLabel'
    | 'copiedCommandLabel'
  > & {
    stepLabelTemplate: string;
  };
}

export function SkillWalkthroughAndInstall({
  slug,
  sourceKind,
  supportedOs,
  steps,
  remoteSkillUrl,
  latestReleaseUrl,
  getAppLabel,
  docsHref,
  docsLabel,
  labels,
}: SkillWalkthroughAndInstallProps) {
  const orderedOs = sortOsCodes(supportedOs.length > 0 ? supportedOs : ['darwin']);
  const [selectedOs, setSelectedOs] = useState<string>(orderedOs[0] ?? 'darwin');
  const [installTab, setInstallTab] = useState<'app' | 'manual'>('app');
  const { copiedKey, copyText } = useCopyState();

  const manualDir = getManualSkillsDir(selectedOs, slug);
  const manualCmd = getManualInstallCommand(selectedOs, slug, remoteSkillUrl);

  return (
    <>
      {/* Interactive OS-aware Step-by-Step Walkthrough */}
      <section className="mx-auto max-w-[1120px] px-5 py-16 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.85rem,3.6vw,2.6rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-[#141821] dark:text-[#f2f4f8]">
              {labels.walkthroughHeading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]">
              {labels.walkthroughSubtitle}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span className="text-[13.5px] font-medium text-[#687080] dark:text-[#848ea3]">
              {labels.osHintLabel}
            </span>
            <div
              className="ceramic-tray inline-flex flex-wrap rounded-full p-1"
              role="group"
              aria-label={labels.osHintLabel}
            >
              {orderedOs.map((code) => {
                const active = selectedOs === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setSelectedOs(code)}
                    aria-pressed={active}
                    className={`rounded-full px-4 py-1.5 text-[14px] font-semibold transition ${
                      active
                        ? 'bg-[#1b5cff] text-white shadow-xs dark:bg-[#2563eb]'
                        : 'text-[#4e5666] hover:text-[#141821] dark:text-[#9ba4b5] dark:hover:text-[#f2f4f8]'
                    }`}
                  >
                    {OS_LABELS[code] ?? code}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <ol className="mt-10 space-y-5">
          {steps.map((step, index) => {
            const stepNum = index + 1;
            const shortcut =
              selectedOs === 'darwin' ? step.shortcutMac : step.shortcutWin;
            const stepAria = labels.stepLabelTemplate.replace('{n}', String(stepNum));

            return (
              <li
                key={step.id}
                className="ceramic-card rounded-[24px] p-6 transition hover:border-[#1b5cff]/35 sm:p-7 dark:hover:border-[#5b8eff]/45"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span
                      aria-label={stepAria}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1b5cff] text-[15px] font-semibold text-white tabular-nums dark:bg-[#2563eb]"
                    >
                      {stepNum}
                    </span>
                    <div>
                      <h3 className="text-[19px] leading-[1.3] font-semibold tracking-[-0.015em] text-[#141821] dark:text-[#f2f4f8]">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center rounded-full bg-[#e6eeff] px-3.5 py-1 text-[13.5px] font-medium text-[#1b5cff] dark:bg-[#1d2b4a] dark:text-[#89b4ff]">
                    {labels.cueKindLabels[step.cueKind]}
                  </span>
                </div>

                <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4e5666] sm:pl-13 dark:text-[#9ba4b5]">
                  {step.instruction}
                </p>

                {shortcut && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-[14px] text-[#4e5666] sm:pl-13 dark:text-[#9ba4b5]">
                    <span className="font-medium text-[#687080] dark:text-[#848ea3]">
                      {labels.shortcutLabel}:
                    </span>
                    <kbd className="rounded-lg border border-[#d5d1c8] bg-[#efede7] px-2.5 py-1 font-mono text-[13.5px] font-semibold text-[#141821] dark:border-[#2b3242] dark:bg-[#151923] dark:text-[#f2f4f8]">
                      {shortcut}
                    </kbd>
                  </div>
                )}

                <div className="mt-5 grid gap-3 border-t border-[#d5d1c8]/80 pt-4 text-[14px] leading-[1.6] text-[#4e5666] sm:grid-cols-2 sm:pl-13 dark:border-[#262d3c] dark:text-[#9ba4b5]">
                  <div className="flex items-start gap-2">
                    <EyeScanIcon
                      size={16}
                      className="mt-0.5 shrink-0 text-[#1b5cff] dark:text-[#7aa8ff]"
                    />
                    <span>
                      <strong className="font-semibold text-[#141821] dark:text-[#f2f4f8]">
                        {labels.visualCueLabel}:{' '}
                      </strong>
                      {step.cueLabel}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircleIcon
                      size={16}
                      className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    />
                    <span>
                      <strong className="font-semibold text-[#141821] dark:text-[#f2f4f8]">
                        {labels.verifyLabel}:{' '}
                      </strong>
                      {step.verifyHint}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Dual-Mode Install Section */}
      <section className="px-5 py-12 sm:px-6">
        <div className="ceramic-tray mx-auto max-w-[1120px] rounded-[36px] p-7 sm:p-11">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-[clamp(1.85rem,3.6vw,2.55rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-[#141821] dark:text-[#f2f4f8]">
                {labels.installHeading}
              </h2>
            </div>

            <div
              className="inline-flex w-fit max-w-full flex-wrap rounded-full border border-[#d5d1c8] bg-[#f8f7f4] p-1 dark:border-[#2b3242] dark:bg-[#1b202b]"
              role="tablist"
              aria-label={labels.installHeading}
            >
              <button
                type="button"
                role="tab"
                aria-selected={installTab === 'app'}
                onClick={() => setInstallTab('app')}
                className={`rounded-full px-5 py-2 text-[14px] font-semibold transition ${
                  installTab === 'app'
                    ? 'bg-[#141821] text-[#f8f7f4] dark:bg-[#f2f4f8] dark:text-[#12151c]'
                    : 'text-[#4e5666] hover:text-[#141821] dark:text-[#9ba4b5] dark:hover:text-[#f2f4f8]'
                }`}
              >
                {labels.installTabApp}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={installTab === 'manual'}
                onClick={() => setInstallTab('manual')}
                className={`rounded-full px-5 py-2 text-[14px] font-semibold transition ${
                  installTab === 'manual'
                    ? 'bg-[#141821] text-[#f8f7f4] dark:bg-[#f2f4f8] dark:text-[#12151c]'
                    : 'text-[#4e5666] hover:text-[#141821] dark:text-[#9ba4b5] dark:hover:text-[#f2f4f8]'
                }`}
              >
                {labels.installTabManual}
              </button>
            </div>
          </div>

          {installTab === 'app' ? (
            sourceKind === 'starter' ? (
              <div className="mt-7 flex items-start gap-3.5 rounded-[24px] border border-emerald-300/80 bg-[#e6f4ec] p-6 sm:p-7 dark:border-emerald-800/70 dark:bg-[#122b22]">
                <CheckCircleIcon
                  size={24}
                  className="mt-0.5 shrink-0 text-emerald-700 dark:text-emerald-400"
                />
                <div>
                  <p className="text-[17px] font-semibold text-[#104730] dark:text-[#a7f3d0]">
                    {labels.starterReadyTitle}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-[1.7] text-[#1c5c40] dark:text-[#c7f9e5]/90">
                    {labels.starterReadyBody}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-7 grid gap-5 md:grid-cols-3">
                {labels.appInstallSteps.map((text, idx) => (
                  <div
                    key={idx}
                    className="ceramic-card rounded-[24px] p-6"
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-[14px] font-semibold tabular-nums ${
                        idx === 0
                          ? 'bg-[#1b5cff] text-white dark:bg-[#2563eb]'
                          : idx === 1
                            ? 'bg-[#141821] text-[#f8f7f4] dark:bg-[#f2f4f8] dark:text-[#12151c]'
                            : 'bg-emerald-600 text-white dark:bg-emerald-500'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <p className="mt-4 text-[15px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="ceramic-card mt-7 rounded-[24px] p-6 sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-2xl text-[15px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
                  {labels.manualInstallIntro}
                </p>
                <div className="ceramic-tray inline-flex w-fit shrink-0 rounded-full p-1">
                  {orderedOs.map((code) => {
                    const active = selectedOs === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setSelectedOs(code)}
                        aria-pressed={active}
                        className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold transition ${
                          active
                            ? 'bg-[#1b5cff] text-white shadow-xs dark:bg-[#2563eb]'
                            : 'text-[#4e5666] hover:text-[#141821] dark:text-[#9ba4b5] dark:hover:text-[#f2f4f8]'
                        }`}
                      >
                        {OS_LABELS[code] ?? code}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <span className="text-[14px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                    {labels.manualInstallPathLabel} ({OS_LABELS[selectedOs] ?? selectedOs})
                  </span>
                  <div className="mt-2 flex flex-col gap-3 rounded-2xl border border-[#d5d1c8] bg-[#efede7] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#262d3c] dark:bg-[#151923]">
                    <code className="overflow-x-auto font-mono text-[13.5px] break-all text-[#141821] dark:text-[#f2f4f8]">
                      {manualDir}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyText('dir', manualDir)}
                      className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#cfc9be] bg-[#f8f7f4] px-4 py-1.5 text-[13.5px] font-semibold text-[#141821] transition hover:border-[#1b5cff]/45 hover:bg-[#fcfbf9] dark:border-[#2e3647] dark:bg-[#222836] dark:text-[#f2f4f8] dark:hover:border-[#5b8eff]/60"
                    >
                      {copiedKey === 'dir' ? (
                        <CopyCheckIcon size={15} />
                      ) : (
                        <CopyIcon size={15} />
                      )}
                      <span>
                        {copiedKey === 'dir'
                          ? labels.copiedCommandLabel
                          : labels.copyCommandLabel}
                      </span>
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[14px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                      {selectedOs === 'windows' ? 'PowerShell' : 'Shell'}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText('cmd', manualCmd)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#141821] px-4 py-1.5 text-[13.5px] font-semibold text-[#f8f7f4] transition hover:bg-[#262d3c] dark:bg-[#f2f4f8] dark:text-[#12151c] dark:hover:bg-white"
                    >
                      {copiedKey === 'cmd' ? (
                        <CopyCheckIcon size={15} />
                      ) : (
                        <CopyIcon size={15} />
                      )}
                      <span>
                        {copiedKey === 'cmd'
                          ? labels.copiedCommandLabel
                          : labels.copyCommandLabel}
                      </span>
                    </button>
                  </div>
                  <pre className="mt-2 overflow-x-auto rounded-2xl border border-[#262d3c] bg-[#141821] p-4 font-mono text-[13.5px] leading-[1.6] text-[#f2f4f8] dark:bg-[#0d1017]">
                    <code>{manualCmd}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={latestReleaseUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#1b5cff] px-7 py-3 text-[14.5px] font-semibold text-white transition hover:bg-[#1449d6] dark:bg-[#2563eb] dark:hover:bg-[#3b76ff]"
            >
              {getAppLabel}
            </a>
            <Link
              href={docsHref}
              className="rounded-full border border-[#cfc9be] bg-[#f8f7f4] px-7 py-3 text-[14.5px] font-semibold text-[#141821] transition hover:border-[#1b5cff]/45 hover:bg-[#fcfbf9] dark:border-[#2e3647] dark:bg-[#222836] dark:text-[#f2f4f8] dark:hover:border-[#5b8eff]/60"
            >
              {docsLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function SkillAuditAccordion({
  license,
  riskCeiling,
  keyId,
  releaseSeq,
  manifestHref,
  manifestSha256,
  skillSha256,
  skillMdHref,
  rawMarkdown,
  labels,
}: {
  license: string;
  riskCeiling: string;
  keyId: string;
  releaseSeq: number;
  manifestHref: string;
  manifestSha256: string;
  skillSha256?: string;
  skillMdHref: string;
  rawMarkdown: string;
  labels: Pick<
    SkillsDetailUiCopy,
    | 'auditAccordionTitle'
    | 'rawSourceAccordionTitle'
    | 'copySourceLabel'
    | 'copiedSourceLabel'
    | 'manifestLinkLabel'
    | 'sha256Label'
    | 'licenseLabel'
    | 'executionModeLabel'
    | 'riskCeilingLabel'
    | 'readOnlyValue'
    | 'viewRawLabel'
  > & {
    keyIdLabel: string;
    seqLabel: string;
  };
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const { copiedKey, copyText } = useCopyState();

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="mt-8 divide-y divide-[#d5d1c8] border-y border-[#d5d1c8] dark:divide-[#262d3c] dark:border-[#262d3c]">
      {/* Expandable 1: Cryptographic Verification & Manifest */}
      <div className="py-5">
        <button
          type="button"
          onClick={() => toggle(0)}
          aria-expanded={openIdx === 0}
          className="flex w-full items-center justify-between gap-4 py-1 text-left text-[16px] font-semibold text-[#141821] dark:text-[#f2f4f8]"
        >
          <span>{labels.auditAccordionTitle}</span>
          <AltArrowDownIcon
            size={18}
            className={`shrink-0 text-[#687080] transition-transform dark:text-[#848ea3] ${
              openIdx === 0 ? 'rotate-180' : ''
            }`}
          />
        </button>

        {openIdx === 0 && (
          <div className="mt-4 space-y-4">
            <dl className="ceramic-card divide-y divide-[#d5d1c8]/70 rounded-2xl px-5 py-1 text-[14px] dark:divide-[#262d3c]">
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="shrink-0 font-medium text-[#687080] dark:text-[#848ea3]">
                  {labels.licenseLabel}
                </dt>
                <dd className="font-mono text-[13.5px] font-medium text-[#141821] dark:text-[#f2f4f8]">
                  {license}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="shrink-0 font-medium text-[#687080] dark:text-[#848ea3]">
                  {labels.executionModeLabel}
                </dt>
                <dd className="font-medium text-[#141821] dark:text-[#f2f4f8]">
                  {labels.readOnlyValue}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="shrink-0 font-medium text-[#687080] dark:text-[#848ea3]">
                  {labels.riskCeilingLabel}
                </dt>
                <dd className="font-mono text-[13.5px] font-medium text-[#141821] dark:text-[#f2f4f8]">
                  {riskCeiling}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="shrink-0 font-medium text-[#687080] dark:text-[#848ea3]">
                  {labels.keyIdLabel}
                </dt>
                <dd className="font-mono text-[13.5px] font-medium text-[#141821] dark:text-[#f2f4f8]">
                  {keyId}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="shrink-0 font-medium text-[#687080] dark:text-[#848ea3]">
                  {labels.seqLabel}
                </dt>
                <dd className="font-mono text-[13.5px] font-medium text-[#141821] tabular-nums dark:text-[#f2f4f8]">
                  #{releaseSeq}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="shrink-0 font-medium text-[#687080] dark:text-[#848ea3]">
                  manifest {labels.sha256Label}
                </dt>
                <dd className="font-mono text-[13.5px] font-medium break-all text-[#1b5cff] sm:text-right dark:text-[#7aa8ff]">
                  {manifestSha256}
                </dd>
              </div>
              {skillSha256 && (
                <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <dt className="shrink-0 font-medium text-[#687080] dark:text-[#848ea3]">
                    SKILL.md {labels.sha256Label}
                  </dt>
                  <dd className="font-mono text-[13.5px] font-medium break-all text-[#1b5cff] sm:text-right dark:text-[#7aa8ff]">
                    {skillSha256}
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-wrap items-center gap-5 text-[14px]">
              <a
                href={manifestHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#141821] transition hover:text-[#1b5cff] dark:text-[#f2f4f8] dark:hover:text-[#7aa8ff]"
              >
                <span>{labels.manifestLinkLabel}</span>
                <ArrowRightUpIcon size={14} />
              </a>
              <a
                href="/skills/v1/release.json"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[13.5px] font-medium text-[#4e5666] transition hover:text-[#1b5cff] dark:text-[#9ba4b5] dark:hover:text-[#7aa8ff]"
              >
                <span>release.json</span>
                <ArrowRightUpIcon size={14} />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Expandable 2: Official Raw SKILL.md */}
      <div className="py-5">
        <button
          type="button"
          onClick={() => toggle(1)}
          aria-expanded={openIdx === 1}
          className="flex w-full items-center justify-between gap-4 py-1 text-left text-[16px] font-semibold text-[#141821] dark:text-[#f2f4f8]"
        >
          <span>{labels.rawSourceAccordionTitle}</span>
          <AltArrowDownIcon
            size={18}
            className={`shrink-0 text-[#687080] transition-transform dark:text-[#848ea3] ${
              openIdx === 1 ? 'rotate-180' : ''
            }`}
          />
        </button>

        {openIdx === 1 && (
          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={skillMdHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#1b5cff] hover:underline dark:text-[#7aa8ff]"
              >
                <span>{labels.viewRawLabel}</span>
                <ArrowRightUpIcon size={14} />
              </a>

              <button
                type="button"
                onClick={() => copyText('source', rawMarkdown)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#141821] px-4 py-1.5 text-[13.5px] font-semibold text-[#f8f7f4] transition hover:bg-[#262d3c] dark:bg-[#f2f4f8] dark:text-[#12151c] dark:hover:bg-white"
              >
                {copiedKey === 'source' ? (
                  <CopyCheckIcon size={15} />
                ) : (
                  <CopyIcon size={15} />
                )}
                <span>
                  {copiedKey === 'source' ? labels.copiedSourceLabel : labels.copySourceLabel}
                </span>
              </button>
            </div>

            <pre className="max-h-[460px] overflow-auto rounded-2xl border border-[#262d3c] bg-[#141821] p-5 font-mono text-[13.5px] leading-[1.6] text-[#f2f4f8] dark:bg-[#0d1017]">
              <code>{rawMarkdown}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
