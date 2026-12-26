import Link from 'next/link';
import {
  ArrowRightUpIcon,
  BookBookmarkIcon,
  BugMinimalisticIcon,
  CheckCircleIcon,
  CpuBoltIcon,
  DevicesIcon,
  GlobalIcon,
  ShieldCheckIcon,
  ShieldKeyholeIcon,
} from '@/components/icons/solar';
import { ComplianceShell } from './compliance-shell';
import { SUPPORT_PAGE_COPY } from '@/lib/support-content';
import {
  discussionsUrl,
  issuesUrl,
  latestVersion,
  securityAdvisoryUrl,
  securityEmail,
  supportEmail,
} from '@/lib/shared';
import { SITE_LOCALE_META, type SiteLocale } from '@/lib/site-locales';

export function SupportPageView({ locale }: { locale: SiteLocale }) {
  const copy = SUPPORT_PAGE_COPY[locale];
  const meta = SITE_LOCALE_META[locale];

  return (
    <ComplianceShell locale={locale} activePage="support">
      {/* Ceramic Hero Band */}
      <section className="ceramic-hero-surface border-b border-[#d5d1c8] px-5 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-14 dark:border-[#262d3c]">
        <div className="mx-auto max-w-[1040px]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6eeff] px-3 py-1 text-[12px] font-semibold text-[#1b5cff] dark:bg-[#1d2b4a] dark:text-[#89b4ff]">
              <DevicesIcon size={15} />
              <span>{copy.badge}</span>
            </span>
            <span className="inline-flex items-center rounded-full border border-[#d5d1c8] bg-[#f8f7f4]/90 px-3 py-1 font-mono text-[11.5px] font-medium text-[#4e5666] tabular-nums dark:border-[#2b3242] dark:bg-[#1b202b]/90 dark:text-[#9ba4b5]">
              Dive Makeup v{latestVersion} · Apache-2.0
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

          {/* 4 Support Channel Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={issuesUrl}
              target="_blank"
              rel="noreferrer"
              className="ceramic-card group flex flex-col justify-between rounded-3xl p-5 transition hover:border-[#1b5cff]/45 dark:hover:border-[#5b8eff]/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-[#1b5cff] dark:text-[#7aa8ff]">
                    {copy.channels.issues.badge}
                  </span>
                  <BugMinimalisticIcon
                    size={18}
                    className="text-[#1b5cff] dark:text-[#7aa8ff]"
                  />
                </div>
                <h2 className="mt-2.5 text-[16.5px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                  {copy.channels.issues.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[#4e5666] dark:text-[#9ba4b5]">
                  {copy.channels.issues.body}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#1b5cff] dark:text-[#7aa8ff]">
                <span>{copy.channels.issues.cta}</span>
                <ArrowRightUpIcon
                  size={13}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>

            <a
              href={discussionsUrl}
              target="_blank"
              rel="noreferrer"
              className="ceramic-card group flex flex-col justify-between rounded-3xl p-5 transition hover:border-[#1b5cff]/45 dark:hover:border-[#5b8eff]/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-[#687080] dark:text-[#848ea3]">
                    {copy.channels.discussions.badge}
                  </span>
                  <GlobalIcon size={18} className="text-[#1b5cff] dark:text-[#7aa8ff]" />
                </div>
                <h2 className="mt-2.5 text-[16.5px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                  {copy.channels.discussions.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[#4e5666] dark:text-[#9ba4b5]">
                  {copy.channels.discussions.body}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#141821] group-hover:text-[#1b5cff] dark:text-[#f2f4f8] dark:group-hover:text-[#7aa8ff]">
                <span>{copy.channels.discussions.cta}</span>
                <ArrowRightUpIcon size={13} />
              </span>
            </a>

            <Link
              href={meta.docsHref}
              className="ceramic-card group flex flex-col justify-between rounded-3xl p-5 transition hover:border-[#1b5cff]/45 dark:hover:border-[#5b8eff]/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-[#687080] dark:text-[#848ea3]">
                    {copy.channels.docs.badge}
                  </span>
                  <BookBookmarkIcon
                    size={18}
                    className="text-[#1b5cff] dark:text-[#7aa8ff]"
                  />
                </div>
                <h2 className="mt-2.5 text-[16.5px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                  {copy.channels.docs.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[#4e5666] dark:text-[#9ba4b5]">
                  {copy.channels.docs.body}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#141821] group-hover:text-[#1b5cff] dark:text-[#f2f4f8] dark:group-hover:text-[#7aa8ff]">
                <span>{copy.channels.docs.cta}</span>
                <ArrowRightUpIcon size={13} />
              </span>
            </Link>

            <a
              href={`mailto:${supportEmail}`}
              className="group flex flex-col justify-between rounded-3xl border border-[#cfc9be] bg-[#f4f2ec] p-5 transition hover:border-[#1b5cff]/45 dark:border-[#2e3647] dark:bg-[#1f2533] dark:hover:border-[#5b8eff]/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-[#4e5666] dark:text-[#9ba4b5]">
                    {copy.channels.email.badge}
                  </span>
                  <ShieldCheckIcon
                    size={18}
                    className="text-[#141821] dark:text-[#f2f4f8]"
                  />
                </div>
                <h2 className="mt-2.5 text-[16.5px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                  {copy.channels.email.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[#4e5666] dark:text-[#9ba4b5]">
                  {copy.channels.email.body}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-[12.5px] font-semibold text-[#141821] group-hover:text-[#1b5cff] dark:text-[#f2f4f8] dark:group-hover:text-[#7aa8ff]">
                <span>{copy.channels.email.cta}</span>
                <ArrowRightUpIcon size={13} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Support Content */}
      <div className="mx-auto max-w-[1040px] space-y-14 px-5 py-14 sm:px-6 sm:py-16">
        {/* Quick Troubleshooting by OS */}
        <section id="troubleshooting" className="scroll-mt-24">
          <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#141821] sm:text-[28px] dark:text-[#f2f4f8]">
            {copy.troubleshootingHeading}
          </h2>
          <p className="mt-2.5 max-w-3xl text-[15.5px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
            {copy.troubleshootingSubtitle}
          </p>

          <div className="mt-6 space-y-5">
            {copy.troubleshootCards.map((card) => (
              <div
                key={card.id}
                id={card.id}
                className="ceramic-card rounded-3xl p-6 sm:p-7"
              >
                <span className="inline-flex rounded-full bg-[#e6eeff] px-3 py-1 font-mono text-[11.5px] font-semibold text-[#1b5cff] dark:bg-[#1d2b4a] dark:text-[#89b4ff]">
                  {card.badge}
                </span>
                <h3 className="mt-3 text-[19px] font-semibold tracking-tight text-[#141821] dark:text-[#f2f4f8]">
                  {card.title}
                </h3>
                <ol className="mt-4 space-y-2.5">
                  {card.steps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e6eeff] font-mono text-[11px] font-semibold text-[#1b5cff] tabular-nums dark:bg-[#1d2b4a] dark:text-[#89b4ff]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-4 rounded-2xl bg-[#efede7] px-4 py-3 text-[13.5px] leading-relaxed text-[#4e5666] dark:bg-[#151923] dark:text-[#9ba4b5]">
                  {card.tip}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Local LLM Engine Ports */}
        <section id="local-engines" className="scroll-mt-24">
          <div className="flex items-center gap-2.5">
            <CpuBoltIcon size={24} className="text-[#1b5cff] dark:text-[#7aa8ff]" />
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#141821] sm:text-[28px] dark:text-[#f2f4f8]">
              {copy.localPorts.heading}
            </h2>
          </div>
          <p className="mt-2.5 max-w-3xl text-[15.5px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
            {copy.localPorts.intro}
          </p>

          <div className="ceramic-card mt-6 overflow-x-auto rounded-[24px]">
            <table className="w-full min-w-[720px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-[#d5d1c8] bg-[#e4e1d9] dark:border-[#262d3c] dark:bg-[#161a24]">
                  <th className="px-4 py-3.5 font-semibold text-[#141821] dark:text-[#f2f4f8]">
                    {copy.localPorts.columns.backend}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-[#1b5cff] dark:text-[#7aa8ff]">
                    {copy.localPorts.columns.port}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-[#4e5666] dark:text-[#9ba4b5]">
                    {copy.localPorts.columns.verify}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-[#4e5666] dark:text-[#9ba4b5]">
                    {copy.localPorts.columns.notes}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d5d1c8]/70 dark:divide-[#262d3c]">
                {copy.localPorts.rows.map((row) => (
                  <tr
                    key={row.backend}
                    className="align-top transition hover:bg-[#efede7]/70 dark:hover:bg-[#222836]/70"
                  >
                    <td className="px-4 py-3.5 font-semibold text-[#141821] dark:text-[#f2f4f8]">
                      {row.backend}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[12.5px] font-medium text-[#1b5cff] tabular-nums dark:text-[#89b4ff]">
                      {row.port}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[12px] text-[#141821]/85 dark:text-[#d7dce6]">
                      {row.verifyCmd}
                    </td>
                    <td className="px-4 py-3.5 text-[#4e5666] dark:text-[#9ba4b5]">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Security Vulnerability Disclosure */}
        <section id="security-disclosure" className="scroll-mt-24">
          <div className="rounded-[28px] border border-amber-300/80 bg-[#faf5e8] p-6 sm:p-8 dark:border-amber-800/60 dark:bg-[#261f14]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-200/75 px-3 py-1 font-mono text-[11.5px] font-semibold text-amber-950 dark:bg-amber-900/50 dark:text-amber-100">
                <ShieldKeyholeIcon size={14} />
                <span>{copy.security.badge}</span>
              </span>
            </div>

            <h2 className="mt-3.5 text-[22px] font-semibold tracking-[-0.025em] text-[#141821] sm:text-[26px] dark:text-amber-100">
              {copy.security.heading}
            </h2>
            <p className="mt-2.5 max-w-3xl text-[14.5px] leading-[1.7] text-[#4e5666] dark:text-[#d7dce6]">
              {copy.security.body}
            </p>

            <ul className="mt-4 space-y-2.5">
              {copy.security.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#4e5666] dark:text-[#d7dce6]"
                >
                  <CheckCircleIcon
                    size={16}
                    className="mt-0.5 shrink-0 text-amber-700 dark:text-amber-300"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={securityAdvisoryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#141821] px-5 py-2.5 text-[13.5px] font-semibold text-[#f8f7f4] transition hover:bg-[#262d3c] dark:bg-[#f2f4f8] dark:text-[#12151c] dark:hover:bg-white"
              >
                <span>{copy.security.advisoryCta}</span>
                <ArrowRightUpIcon size={14} />
              </a>
              <a
                href={`mailto:${securityEmail}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#cfc9be] bg-[#f8f7f4] px-5 py-2.5 font-mono text-[13px] font-semibold text-[#141821] transition hover:border-[#1b5cff]/45 hover:bg-[#fcfbf9] dark:border-[#2e3647] dark:bg-[#222836] dark:text-[#f2f4f8] dark:hover:border-[#5b8eff]/60"
              >
                <span>{copy.security.emailCta}</span>
                <ArrowRightUpIcon size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* Version & Platform Support Matrix */}
        <section id="platform-matrix" className="scroll-mt-24">
          <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#141821] sm:text-[28px] dark:text-[#f2f4f8]">
            {copy.matrix.heading}
          </h2>
          <p className="mt-2.5 max-w-3xl text-[15px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
            {copy.matrix.intro}
          </p>

          <div className="ceramic-card mt-6 overflow-x-auto rounded-[24px]">
            <table className="w-full min-w-[740px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-[#d5d1c8] bg-[#e4e1d9] dark:border-[#262d3c] dark:bg-[#161a24]">
                  <th className="px-4 py-3.5 font-semibold text-[#141821] dark:text-[#f2f4f8]">
                    {copy.matrix.columns.platform}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-[#4e5666] dark:text-[#9ba4b5]">
                    {copy.matrix.columns.arch}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-[#4e5666] dark:text-[#9ba4b5]">
                    {copy.matrix.columns.channels}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-[#1b5cff] dark:text-[#7aa8ff]">
                    {copy.matrix.columns.status}
                  </th>
                  <th className="px-4 py-3.5 font-semibold text-[#4e5666] dark:text-[#9ba4b5]">
                    {copy.matrix.columns.permissions}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d5d1c8]/70 dark:divide-[#262d3c]">
                {copy.matrix.rows.map((row) => (
                  <tr key={row.platform} className="align-top">
                    <td className="px-4 py-3.5 font-semibold text-[#141821] dark:text-[#f2f4f8]">
                      {row.platform}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[12px] text-[#4e5666] dark:text-[#9ba4b5]">
                      {row.arch}
                    </td>
                    <td className="px-4 py-3.5 text-[#141821]/85 dark:text-[#d7dce6]">
                      {row.channels}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#1b5cff] dark:text-[#89b4ff]">
                      {row.status}
                    </td>
                    <td className="px-4 py-3.5 text-[#4e5666] dark:text-[#9ba4b5]">
                      {row.permissions}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="ceramic-tray mt-4 rounded-2xl px-4 py-3 text-[13px] leading-relaxed text-[#4e5666] dark:text-[#9ba4b5]">
            {copy.matrix.footprintFootnote}
          </p>
        </section>

        {/* Privacy Cross-Link Banner */}
        <section>
          <div className="flex flex-col items-start justify-between gap-5 rounded-[28px] bg-[#1b5cff] p-6 text-white sm:flex-row sm:items-center sm:p-8 dark:bg-[#194ad4]">
            <div className="max-w-2xl">
              <h2 className="text-[20px] font-semibold tracking-tight text-white sm:text-[22px]">
                {copy.privacyBanner.title}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-blue-100">
                {copy.privacyBanner.body}
              </p>
            </div>
            <Link
              href={meta.privacyHref}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f8f7f4] px-5 py-2.5 text-[13.5px] font-semibold text-[#141821] transition hover:bg-white"
            >
              <span>{copy.privacyBanner.cta}</span>
              <ArrowRightUpIcon size={14} />
            </Link>
          </div>
        </section>
      </div>
    </ComplianceShell>
  );
}
