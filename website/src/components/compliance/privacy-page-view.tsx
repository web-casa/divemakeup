import Link from 'next/link';
import {
  ArrowRightUpIcon,
  CheckCircleIcon,
  CpuBoltIcon,
  DatabaseIcon,
  FolderSecurityIcon,
  LockKeyholeIcon,
  ServerSquareIcon,
  ShieldCheckIcon,
  ShieldKeyholeIcon,
} from '@/components/icons/solar';
import { ComplianceShell } from './compliance-shell';
import { PRIVACY_POLICY_COPY } from '@/lib/privacy-content';
import { COMPLIANCE_SHELL_COPY } from '@/lib/compliance-shell-i18n';
import {
  issuesUrl,
  latestVersion,
  policyLastUpdated,
  securityAdvisoryUrl,
  supportEmail,
} from '@/lib/shared';
import { SITE_LOCALE_META, type SiteLocale } from '@/lib/site-locales';

export function PrivacyPageView({ locale }: { locale: SiteLocale }) {
  const copy = PRIVACY_POLICY_COPY[locale];
  const shell = COMPLIANCE_SHELL_COPY[locale];
  const meta = SITE_LOCALE_META[locale];

  return (
    <ComplianceShell locale={locale} activePage="privacy">
      {/* Ceramic Hero Band */}
      <section className="ceramic-hero-surface border-b border-[#d5d1c8] px-5 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-14 dark:border-[#262d3c]">
        <div className="mx-auto max-w-[1040px]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6eeff] px-3 py-1 text-[12px] font-semibold text-[#1b5cff] dark:bg-[#1d2b4a] dark:text-[#89b4ff]">
              <ShieldCheckIcon size={15} />
              <span>{copy.badge}</span>
            </span>
            <span className="inline-flex items-center rounded-full border border-[#d5d1c8] bg-[#f8f7f4]/90 px-3 py-1 font-mono text-[11.5px] font-medium text-[#4e5666] tabular-nums dark:border-[#2b3242] dark:bg-[#1b202b]/90 dark:text-[#9ba4b5]">
              {shell.lastUpdatedLabel}: {policyLastUpdated} · v{latestVersion}
            </span>
          </div>

          <h1 className="mt-5 text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-[#141821] dark:text-[#f2f4f8]">
            {copy.title}
          </h1>

          <p className="mt-4 max-w-3xl text-[16.5px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
            {copy.subtitle}
          </p>

          {copy.localeNotice && (
            <div className="ceramic-card mt-5 rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed text-[#4e5666] dark:text-[#9ba4b5]">
              {copy.localeNotice}
            </div>
          )}

          {/* Quick Jump Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {copy.toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-full border border-[#cfc9be] bg-[#f8f7f4] px-3.5 py-1.5 text-[12.5px] font-medium text-[#4e5666] transition hover:border-[#1b5cff]/45 hover:bg-[#fcfbf9] hover:text-[#1b5cff] dark:border-[#2e3647] dark:bg-[#1b202b] dark:text-[#9ba4b5] dark:hover:border-[#5b8eff]/60 dark:hover:bg-[#222836] dark:hover:text-[#7aa8ff]"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* 3 Executive Summary Ceramic Cards */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {copy.summaryCards.map((card, idx) => (
              <div
                key={card.label}
                className={`rounded-3xl border p-5 sm:p-6 ${
                  idx === 0
                    ? 'ceramic-card'
                    : idx === 1
                      ? 'border-[#d5d1c8] bg-[#f4f2ec]/95 dark:border-[#2b3242] dark:bg-[#1f2533]'
                      : 'border-[#cfc9be] bg-[#efede7]/95 dark:border-[#2e3647] dark:bg-[#1d2330]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wide text-[#1b5cff] uppercase dark:text-[#7aa8ff]">
                  {idx === 0 && <ShieldKeyholeIcon size={14} />}
                  {idx === 1 && <LockKeyholeIcon size={14} />}
                  {idx === 2 && <CpuBoltIcon size={14} />}
                  <span>{card.label}</span>
                </span>
                <h2 className="mt-2.5 text-[17px] font-semibold tracking-tight text-[#141821] dark:text-[#f2f4f8]">
                  {card.title}
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Policy Body */}
      <div className="mx-auto max-w-[1040px] space-y-14 px-5 py-14 sm:px-6 sm:py-16">
        {/* 1. Zero Telemetry */}
        <section id="zero-telemetry" className="scroll-mt-24">
          <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#141821] sm:text-[28px] dark:text-[#f2f4f8]">
            {copy.sections.zeroTelemetry.heading}
          </h2>
          <p className="mt-3 max-w-3xl text-[15.5px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
            {copy.sections.zeroTelemetry.intro}
          </p>
          <ul className="ceramic-card mt-5 space-y-3 rounded-3xl p-6">
            {copy.sections.zeroTelemetry.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]"
              >
                <CheckCircleIcon
                  size={18}
                  className="mt-0.5 shrink-0 text-[#1b5cff] dark:text-[#7aa8ff]"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 2. BYOK Third-Party AI Providers */}
        <section id="byok-providers" className="scroll-mt-24">
          <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#141821] sm:text-[28px] dark:text-[#f2f4f8]">
            {copy.sections.byok.heading}
          </h2>
          <p className="mt-3 max-w-3xl text-[15.5px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
            {copy.sections.byok.intro}
          </p>

          <div className="mt-5 rounded-3xl border border-[#1b5cff]/25 bg-[#e6eeff]/70 p-5 sm:p-6 dark:border-[#5b8eff]/30 dark:bg-[#1d2b4a]/70">
            <div className="flex items-center gap-2 text-[15px] font-semibold text-[#123da8] dark:text-[#c7dbff]">
              <ShieldCheckIcon
                size={19}
                className="shrink-0 text-[#1b5cff] dark:text-[#89b4ff]"
              />
              <span>{copy.sections.byok.consentCalloutTitle}</span>
            </div>
            <p className="mt-2 text-[14px] leading-[1.7] text-[#1e315c] dark:text-[#d7e5ff]">
              {copy.sections.byok.consentCalloutBody}
            </p>
          </div>

          <div className="ceramic-card mt-6 overflow-x-auto rounded-[24px]">
            <table className="w-full min-w-[760px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-[#d5d1c8] bg-[#e4e1d9] dark:border-[#262d3c] dark:bg-[#161a24]">
                  <th className="px-4 py-3.5 font-semibold text-[#141821] dark:text-[#f2f4f8]">
                    {copy.sections.byok.columns.provider}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-[#4e5666] dark:text-[#9ba4b5]">
                    {copy.sections.byok.columns.models}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-[#4e5666] dark:text-[#9ba4b5]">
                    {copy.sections.byok.columns.endpoint}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-[#4e5666] dark:text-[#9ba4b5]">
                    {copy.sections.byok.columns.dataSent}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-[#1b5cff] dark:text-[#7aa8ff]">
                    {copy.sections.byok.columns.consent}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d5d1c8]/70 dark:divide-[#262d3c]">
                {copy.sections.byok.providers.map((row) => (
                  <tr
                    key={row.provider}
                    className="align-top transition hover:bg-[#efede7]/70 dark:hover:bg-[#222836]/70"
                  >
                    <td className="px-4 py-3.5 font-semibold text-[#141821] dark:text-[#f2f4f8]">
                      {row.provider}
                    </td>
                    <td className="px-4 py-3.5 text-[#4e5666] dark:text-[#9ba4b5]">
                      {row.models}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[12px] text-[#4e5666] dark:text-[#9ba4b5]">
                      {row.endpoint}
                    </td>
                    <td className="px-4 py-3.5 text-[#141821]/85 dark:text-[#d7dce6]">
                      {row.dataSent}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#1b5cff] dark:text-[#89b4ff]">
                      {row.consentNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. 100% Local Private Mode */}
        <section id="local-private-mode" className="scroll-mt-24">
          <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#141821] sm:text-[28px] dark:text-[#f2f4f8]">
            {copy.sections.localMode.heading}
          </h2>
          <p className="mt-3 max-w-3xl text-[15.5px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
            {copy.sections.localMode.intro}
          </p>

          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-300/80 bg-[#e6f4ec] px-5 py-4 text-[14px] font-medium text-[#104730] dark:border-emerald-800/70 dark:bg-[#122b22] dark:text-[#a7f3d0]">
            <ServerSquareIcon size={20} className="mt-0.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
            <span>{copy.sections.localMode.zeroCloudCallout}</span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copy.sections.localMode.engines.map((engine) => (
              <div
                key={engine.name}
                className="ceramic-card rounded-3xl p-5 transition hover:border-[#1b5cff]/40 dark:hover:border-[#5b8eff]/50"
              >
                <div className="font-mono text-[11.5px] font-semibold text-[#1b5cff] tabular-nums dark:text-[#7aa8ff]">
                  {engine.address}
                </div>
                <h3 className="mt-1.5 text-[16.5px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                  {engine.name}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]">
                  {engine.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Local Storage, Hard Privacy Floors & One-Click Deletion */}
        <section id="local-storage" className="scroll-mt-24">
          <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#141821] sm:text-[28px] dark:text-[#f2f4f8]">
            {copy.sections.localStorage.heading}
          </h2>
          <p className="mt-3 max-w-3xl text-[15.5px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
            {copy.sections.localStorage.intro}
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {copy.sections.localStorage.storageItems.map((item, idx) => (
              <div
                key={item.title}
                className="ceramic-card rounded-3xl p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-[#e6eeff] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#1b5cff] dark:bg-[#1d2b4a] dark:text-[#89b4ff]">
                    {item.badge}
                  </span>
                  {idx === 0 && (
                    <LockKeyholeIcon size={18} className="text-[#1b5cff] dark:text-[#7aa8ff]" />
                  )}
                  {idx === 1 && (
                    <FolderSecurityIcon size={18} className="text-[#1b5cff] dark:text-[#7aa8ff]" />
                  )}
                  {idx === 2 && (
                    <DatabaseIcon size={18} className="text-[#1b5cff] dark:text-[#7aa8ff]" />
                  )}
                </div>
                <h3 className="mt-3 text-[16.5px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="ceramic-card mt-6 rounded-3xl p-6 sm:p-7">
            <h3 className="text-[18px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
              {copy.sections.localStorage.hardFloorTitle}
            </h3>
            <p className="mt-1.5 text-[14.5px] text-[#4e5666] dark:text-[#9ba4b5]">
              {copy.sections.localStorage.hardFloorIntro}
            </p>
            <ul className="mt-4 space-y-2.5">
              {copy.sections.localStorage.hardFloorBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]"
                >
                  <ShieldCheckIcon
                    size={17}
                    className="mt-0.5 shrink-0 text-[#1b5cff] dark:text-[#7aa8ff]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#d5d1c8] pt-5 dark:border-[#262d3c]">
              <h4 className="text-[16px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                {copy.sections.localStorage.deletionTitle}
              </h4>
              <p className="mt-1.5 text-[14px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
                {copy.sections.localStorage.deletionBody}
              </p>
            </div>
          </div>
        </section>

        {/* 5. Store-Specific Disclosures */}
        <section id="store-disclosures" className="scroll-mt-24">
          <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#141821] sm:text-[28px] dark:text-[#f2f4f8]">
            {copy.sections.stores.heading}
          </h2>
          <p className="mt-3 max-w-3xl text-[15.5px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
            {copy.sections.stores.intro}
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-[#1b5cff]/25 bg-[#e6eeff]/55 p-6 sm:p-7 dark:border-[#5b8eff]/30 dark:bg-[#1d2b4a]/50">
              <span className="inline-flex rounded-full bg-[#1b5cff] px-3 py-1 font-mono text-[11px] font-semibold text-white dark:bg-[#2563eb]">
                {copy.sections.stores.macAppStore.badge}
              </span>
              <h3 className="mt-3.5 text-[19px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                {copy.sections.stores.macAppStore.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {copy.sections.stores.macAppStore.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#141821]/85 dark:text-[#d7dce6]"
                  >
                    <CheckCircleIcon
                      size={16}
                      className="mt-0.5 shrink-0 text-[#1b5cff] dark:text-[#89b4ff]"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ceramic-card rounded-3xl p-6 sm:p-7">
              <span className="inline-flex rounded-full bg-[#141821] px-3 py-1 font-mono text-[11px] font-semibold text-[#f8f7f4] dark:bg-[#f2f4f8] dark:text-[#12151c]">
                {copy.sections.stores.microsoftStore.badge}
              </span>
              <h3 className="mt-3.5 text-[19px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                {copy.sections.stores.microsoftStore.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {copy.sections.stores.microsoftStore.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]"
                  >
                    <CheckCircleIcon
                      size={16}
                      className="mt-0.5 shrink-0 text-[#1b5cff] dark:text-[#7aa8ff]"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6. Contact & Revision Notice */}
        <section id="contact" className="scroll-mt-24">
          <div className="ceramic-tray rounded-[28px] p-6 sm:p-8">
            <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-[#141821] sm:text-[26px] dark:text-[#f2f4f8]">
              {copy.sections.contact.heading}
            </h2>
            <p className="mt-2.5 max-w-3xl text-[15px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
              {copy.sections.contact.intro}
            </p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
              <a
                href={`mailto:${supportEmail}`}
                className="ceramic-card flex flex-col justify-between rounded-2xl p-4 transition hover:border-[#1b5cff]/45 dark:hover:border-[#5b8eff]/60"
              >
                <span className="text-[12px] font-medium text-[#687080] dark:text-[#848ea3]">
                  {copy.sections.contact.emailLabel}
                </span>
                <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[13.5px] font-semibold text-[#1b5cff] dark:text-[#7aa8ff]">
                  <span>{supportEmail}</span>
                  <ArrowRightUpIcon size={14} />
                </span>
              </a>

              <a
                href={issuesUrl}
                target="_blank"
                rel="noreferrer"
                className="ceramic-card flex flex-col justify-between rounded-2xl p-4 transition hover:border-[#1b5cff]/45 dark:hover:border-[#5b8eff]/60"
              >
                <span className="text-[12px] font-medium text-[#687080] dark:text-[#848ea3]">
                  {copy.sections.contact.githubLabel}
                </span>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                  <span>github.com/web-casa/divemakeup/issues</span>
                  <ArrowRightUpIcon
                    size={14}
                    className="shrink-0 text-[#1b5cff] dark:text-[#7aa8ff]"
                  />
                </span>
              </a>

              <a
                href={securityAdvisoryUrl}
                target="_blank"
                rel="noreferrer"
                className="ceramic-card flex flex-col justify-between rounded-2xl p-4 transition hover:border-[#1b5cff]/45 dark:hover:border-[#5b8eff]/60"
              >
                <span className="text-[12px] font-medium text-[#687080] dark:text-[#848ea3]">
                  {copy.sections.contact.securityLabel}
                </span>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                  <span>GitHub Security Advisories</span>
                  <ArrowRightUpIcon
                    size={14}
                    className="shrink-0 text-[#1b5cff] dark:text-[#7aa8ff]"
                  />
                </span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#d5d1c8] pt-5 dark:border-[#262d3c]">
              <p className="max-w-2xl text-[13px] leading-relaxed text-[#687080] dark:text-[#848ea3]">
                {copy.sections.contact.effectiveNote}
              </p>
              <Link
                href={meta.supportHref}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#141821] px-4 py-2 text-[13px] font-semibold text-[#f8f7f4] transition hover:bg-[#262d3c] dark:bg-[#f2f4f8] dark:text-[#12151c] dark:hover:bg-white"
              >
                <span>{copy.sections.contact.supportLinkLabel}</span>
                <ArrowRightUpIcon size={13} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </ComplianceShell>
  );
}
