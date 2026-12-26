'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AltArrowDownIcon, ArrowRightUpIcon } from '@/components/icons/solar';

interface SkillsVerifyAccordionProps {
  keyId: string;
  releaseSeq: number;
  generatedAtUtc: string;
  expiresAtUtc: string;
  publicKeyHex: string;
  privacyHref: string;
  labels: {
    verifyItem1Title: string;
    verifyItem1Intro: string;
    keyIdLabel: string;
    seqLabel: string;
    generatedLabel: string;
    expiresLabel: string;
    publicKeyLabel: string;
    registryFilesLabel: string;
    verifyItem2Title: string;
    verifyItem2Body: string;
    privacyLinkLabel: string;
  };
}

export function SkillsVerifyAccordion({
  keyId,
  releaseSeq,
  generatedAtUtc,
  expiresAtUtc,
  publicKeyHex,
  privacyHref,
  labels,
}: SkillsVerifyAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="mt-10 divide-y divide-[#d5d1c8] border-y border-[#d5d1c8] dark:divide-[#262d3c] dark:border-[#262d3c]">
      {/* Item 1: Ed25519 Signature & Static Registry Endpoints */}
      <div className="py-5">
        <button
          type="button"
          onClick={() => toggle(0)}
          aria-expanded={openIdx === 0}
          className="flex w-full items-center justify-between gap-4 py-1 text-left text-[16px] font-semibold text-[#141821] dark:text-[#f2f4f8]"
        >
          <span>{labels.verifyItem1Title}</span>
          <AltArrowDownIcon
            size={18}
            className={`shrink-0 text-[#687080] transition-transform dark:text-[#848ea3] ${openIdx === 0 ? 'rotate-180' : ''}`}
          />
        </button>

        {openIdx === 0 && (
          <div className="mt-4 space-y-5 pr-2 text-[14.5px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]">
            <p>{labels.verifyItem1Intro}</p>

            <dl className="ceramic-card divide-y divide-[#d5d1c8]/70 rounded-2xl px-5 py-1 dark:divide-[#262d3c]">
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
                  {labels.generatedLabel}
                </dt>
                <dd className="font-mono text-[13.5px] font-medium text-[#141821] tabular-nums dark:text-[#f2f4f8]">
                  {generatedAtUtc}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="shrink-0 font-medium text-[#687080] dark:text-[#848ea3]">
                  {labels.expiresLabel}
                </dt>
                <dd className="font-mono text-[13.5px] font-medium text-[#141821] tabular-nums dark:text-[#f2f4f8]">
                  {expiresAtUtc}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <dt className="shrink-0 font-medium text-[#687080] dark:text-[#848ea3]">
                  {labels.publicKeyLabel}
                </dt>
                <dd className="font-mono text-[13.5px] font-medium break-all text-[#1b5cff] sm:text-right dark:text-[#7aa8ff]">
                  {publicKeyHex}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
              <span className="font-medium text-[#687080] dark:text-[#848ea3]">
                {labels.registryFilesLabel}:
              </span>
              <a
                href="/skills/v1/release.json"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[13.5px] font-medium text-[#141821] transition hover:text-[#1b5cff] dark:text-[#f2f4f8] dark:hover:text-[#7aa8ff]"
              >
                <span>release.json</span>
                <ArrowRightUpIcon size={13} />
              </a>
              <a
                href="/skills/v1/index.json"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[13.5px] font-medium text-[#141821] transition hover:text-[#1b5cff] dark:text-[#f2f4f8] dark:hover:text-[#7aa8ff]"
              >
                <span>index.json</span>
                <ArrowRightUpIcon size={13} />
              </a>
              <a
                href="/skills/v1/revoked.json"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[13.5px] font-medium text-[#141821] transition hover:text-[#1b5cff] dark:text-[#f2f4f8] dark:hover:text-[#7aa8ff]"
              >
                <span>revoked.json</span>
                <ArrowRightUpIcon size={13} />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Item 2: Read-Only Safety Model & Privacy */}
      <div className="py-5">
        <button
          type="button"
          onClick={() => toggle(1)}
          aria-expanded={openIdx === 1}
          className="flex w-full items-center justify-between gap-4 py-1 text-left text-[16px] font-semibold text-[#141821] dark:text-[#f2f4f8]"
        >
          <span>{labels.verifyItem2Title}</span>
          <AltArrowDownIcon
            size={18}
            className={`shrink-0 text-[#687080] transition-transform dark:text-[#848ea3] ${openIdx === 1 ? 'rotate-180' : ''}`}
          />
        </button>

        {openIdx === 1 && (
          <div className="mt-3 pr-8 text-[15px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
            <p>{labels.verifyItem2Body}</p>
            <p className="mt-3">
              <Link
                href={privacyHref}
                className="inline-flex items-center gap-1 font-semibold text-[#1b5cff] transition hover:underline dark:text-[#7aa8ff]"
              >
                <span>{labels.privacyLinkLabel}</span>
                <ArrowRightUpIcon size={14} />
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
