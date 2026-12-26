import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ComplianceShell } from '@/components/compliance/compliance-shell';
import {
  SkillAuditAccordion,
  SkillHeroActions,
  SkillTriggerPromptBox,
  SkillWalkthroughAndInstall,
} from './skill-detail-interactive';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
} from '@/components/icons/solar';
import { latestReleaseUrl, siteUrl } from '@/lib/shared';
import {
  SITE_LOCALES,
  SITE_LOCALE_META,
  getSkillDetailHref,
  type SiteLocale,
} from '@/lib/site-locales';
import {
  REGISTRY_KEY_ID,
  SKILL_OS_LABELS,
  SKILLS_UI_COPY,
  getLocalizedSkillDetail,
  getRelatedSkills,
  loadSkillsCatalog,
} from '@/lib/skills-registry';

function formatOsText(osList: string[]): string {
  return osList.map((code) => SKILL_OS_LABELS[code] ?? code).join(' · ');
}

export function SkillDetailView({
  locale,
  slug,
}: {
  locale: SiteLocale;
  slug: string;
}) {
  const detail = getLocalizedSkillDetail(locale, slug);
  if (!detail) {
    notFound();
  }

  const copy = SKILLS_UI_COPY[locale];
  const detailCopy = copy.detail;
  const meta = SITE_LOCALE_META[locale];
  const { release } = loadSkillsCatalog();
  const related = getRelatedSkills(locale, slug, 3);

  const localeHrefs = SITE_LOCALES.reduce<Record<SiteLocale, string>>((acc, code) => {
    acc[code] = getSkillDetailHref(code, detail.name);
    return acc;
  }, {} as Record<SiteLocale, string>);

  const canonicalUrl = `${siteUrl}${detail.detailHref}`;
  const homeUrl = meta.href === '/' ? siteUrl : `${siteUrl}${meta.href}`;
  const skillsCatalogUrl = `${siteUrl}${meta.skillsHref}`;
  const remoteSkillUrl = `${siteUrl}${detail.skillMdHref}`;

  const isStarter = detail.sourceKind === 'starter';
  const sourceBadge = isStarter ? copy.sourceStarterBadge : copy.sourceCatalogBadge;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: detailCopy.homeLabel,
          item: homeUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: detailCopy.skillsLabel,
          item: skillsCatalogUrl,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: detail.title,
          item: canonicalUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: detail.title,
      description: detail.summary,
      inLanguage: meta.bcp47,
      totalTime: 'PT3M',
      tool: detail.apps.map((app) => ({
        '@type': 'HowToTool',
        name: app,
      })),
      step: detail.steps.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: step.title,
        text: step.instruction,
      })),
    },
  ];

  return (
    <ComplianceShell locale={locale} activePage="skills" localeHrefs={localeHrefs}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* Breadcrumb + Sculpted Ceramic Detail Hero */}
      <section className="ceramic-hero-surface border-b border-[#d5d1c8] px-5 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-14 dark:border-[#262d3c]">
        <div className="mx-auto max-w-[1120px]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[14px] text-[#687080] dark:text-[#848ea3]"
          >
            <Link
              href={meta.href}
              className="transition hover:text-[#141821] dark:hover:text-[#f2f4f8]"
            >
              {detailCopy.homeLabel}
            </Link>
            <span aria-hidden="true" className="text-[#c5c0b6] dark:text-[#3a4354]">
              /
            </span>
            <Link
              href={meta.skillsHref}
              className="transition hover:text-[#141821] dark:hover:text-[#f2f4f8]"
            >
              {detailCopy.skillsLabel}
            </Link>
            <span aria-hidden="true" className="text-[#c5c0b6] dark:text-[#3a4354]">
              /
            </span>
            <span className="font-medium text-[#141821] dark:text-[#f2f4f8]">{detail.title}</span>
          </nav>

          {/* Eyebrow metadata */}
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] font-medium text-[#4e5666] dark:text-[#9ba4b5]">
            <span className="font-semibold text-[#1b5cff] dark:text-[#7aa8ff]">
              {detail.appLabel}
            </span>
            <span aria-hidden="true" className="text-[#c5c0b6] dark:text-[#3a4354]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  isStarter
                    ? 'bg-emerald-500 dark:bg-emerald-400'
                    : 'bg-[#1b5cff] dark:bg-[#5b8eff]'
                }`}
              />
              <span>{sourceBadge}</span>
            </span>
            <span aria-hidden="true" className="text-[#c5c0b6] dark:text-[#3a4354]">
              ·
            </span>
            <span>{formatOsText(detail.os)}</span>
            <span aria-hidden="true" className="text-[#c5c0b6] dark:text-[#3a4354]">
              ·
            </span>
            <span className="tabular-nums">v{detail.version}</span>
          </div>

          <h1 className="mt-4 max-w-4xl text-[clamp(2.1rem,4.6vw,3.35rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-[#141821] dark:text-[#f2f4f8]">
            {detail.title}
          </h1>

          <p className="mt-5 max-w-3xl text-[17px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
            {detail.summary}
          </p>

          <div className="mt-8">
            <SkillHeroActions
              slug={detail.name}
              skillMdHref={detail.skillMdHref}
              copySkillIdLabel={detailCopy.copySkillIdLabel}
              copiedSkillIdLabel={detailCopy.copiedSkillIdLabel}
              downloadSkillLabel={detailCopy.downloadSkillLabel}
              viewRawLabel={detailCopy.viewRawLabel}
            />
          </div>

          <p className="mt-5 max-w-3xl text-[14px] leading-[1.65] text-[#687080] dark:text-[#848ea3]">
            {detailCopy.englishPayloadNote}
          </p>
        </div>
      </section>

      {/* Two-Column Context Band */}
      <section className="mx-auto max-w-[1120px] px-5 pt-10 pb-6 sm:px-6">
        <div className="ceramic-tray grid gap-8 rounded-[28px] p-7 sm:p-8 lg:grid-cols-2 lg:gap-10">
          {/* Left: When to use + Trigger Quote + Compatibility */}
          <div>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#141821] dark:text-[#f2f4f8]">
              {detailCopy.whenToUseHeading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]">
              {detail.whenToUse}
            </p>

            {detail.triggerExample && (
              <SkillTriggerPromptBox
                label={detailCopy.triggerExampleLabel}
                prompt={detail.triggerExample}
                copyPromptLabel={detailCopy.copyPromptLabel}
                copiedPromptLabel={detailCopy.copiedPromptLabel}
              />
            )}

            <p className="mt-5 text-[14px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]">
              <strong className="font-semibold text-[#141821] dark:text-[#f2f4f8]">
                {detailCopy.compatibilityLabel}:{' '}
              </strong>
              {detail.compatibility}
            </p>
          </div>

          {/* Right: Prerequisites + Configurable Parameters */}
          <div className="space-y-7">
            <div>
              <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#141821] dark:text-[#f2f4f8]">
                {detailCopy.prerequisitesHeading}
              </h2>
              <ul className="mt-4 space-y-3">
                {detail.prerequisites.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[15px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]"
                  >
                    <CheckCircleIcon
                      size={18}
                      className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {detail.parameters.length > 0 && (
              <div className="border-t border-[#d5d1c8] pt-6 dark:border-[#262d3c]">
                <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[#141821] dark:text-[#f2f4f8]">
                  {detailCopy.parametersHeading}
                </h2>
                <div className="mt-4 space-y-3">
                  {detail.parameters.map((param) => (
                    <div
                      key={param.name}
                      className="ceramic-card rounded-[20px] p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <code className="font-mono text-[14.5px] font-semibold text-[#141821] dark:text-[#f2f4f8]">
                          {param.name}
                        </code>
                        {param.defaultValue && (
                          <span className="text-[14px] text-[#687080] dark:text-[#848ea3]">
                            {detailCopy.defaultValueLabel}:{' '}
                            <strong className="font-mono font-semibold text-[#1b5cff] dark:text-[#7aa8ff]">
                              {param.defaultValue}
                            </strong>
                          </span>
                        )}
                      </div>
                      {param.description && (
                        <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#4e5666] dark:text-[#9ba4b5]">
                          {param.description}
                        </p>
                      )}
                      {param.allowedValues.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-2 text-[14px]">
                          <span className="text-[#687080] dark:text-[#848ea3]">
                            {detailCopy.allowedValuesLabel}:
                          </span>
                          {param.allowedValues.map((val) => (
                            <span
                              key={val}
                              className="rounded-full bg-[#efede7] px-3 py-0.5 font-mono text-[13.5px] font-medium text-[#141821] dark:bg-[#151923] dark:text-[#f2f4f8]"
                            >
                              {val}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* OS-synced Walkthrough + Dual-Mode Install */}
      <SkillWalkthroughAndInstall
        slug={detail.name}
        version={detail.version}
        sourceKind={detail.sourceKind}
        supportedOs={detail.os}
        steps={detail.steps}
        remoteSkillUrl={remoteSkillUrl}
        latestReleaseUrl={latestReleaseUrl}
        getAppLabel={copy.getAppLabel}
        docsHref={meta.docsHref}
        docsLabel={copy.docsLabel}
        labels={{
          walkthroughHeading: detailCopy.walkthroughHeading,
          walkthroughSubtitle: detailCopy.walkthroughSubtitle,
          osHintLabel: detailCopy.osHintLabel,
          visualCueLabel: detailCopy.visualCueLabel,
          verifyLabel: detailCopy.verifyLabel,
          shortcutLabel: detailCopy.shortcutLabel,
          cueKindLabels: detailCopy.cueKindLabels,
          installHeading: detailCopy.installHeading,
          starterReadyTitle: detailCopy.starterReadyTitle,
          starterReadyBody: detailCopy.starterReadyBody,
          installTabApp: detailCopy.installTabApp,
          installTabManual: detailCopy.installTabManual,
          appInstallSteps: detailCopy.appInstallSteps,
          manualInstallIntro: detailCopy.manualInstallIntro,
          manualInstallPathLabel: detailCopy.manualInstallPathLabel,
          copyCommandLabel: detailCopy.copyCommandLabel,
          copiedCommandLabel: detailCopy.copiedCommandLabel,
          stepLabelTemplate: detailCopy.stepLabel(999111).replace('999111', '{n}'),
        }}
      />

      {/* Safety & Source Audit Accordion */}
      <section className="px-5 py-16 sm:px-6">
        <div className="mx-auto max-w-[860px]">
          <h2 className="text-[clamp(1.75rem,3.4vw,2.4rem)] font-semibold tracking-[-0.03em] text-[#141821] dark:text-[#f2f4f8]">
            {detailCopy.safetyHeading}
          </h2>

          <ul className="mt-6 space-y-3">
            {detailCopy.safetyBullets.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-[15px] leading-[1.7] text-[#4e5666] dark:text-[#9ba4b5]"
              >
                <ShieldCheckIcon
                  size={19}
                  className="mt-0.5 shrink-0 text-[#1b5cff] dark:text-[#7aa8ff]"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <SkillAuditAccordion
            license={detail.license}
            riskCeiling={detail.risk_ceiling}
            keyId={release.key_id || REGISTRY_KEY_ID}
            releaseSeq={release.release_seq}
            manifestHref={detail.manifestHref}
            manifestSha256={detail.manifest_sha256}
            skillSha256={detail.skill_sha256}
            skillMdHref={detail.skillMdHref}
            rawMarkdown={detail.rawMarkdown}
            labels={{
              auditAccordionTitle: detailCopy.auditAccordionTitle,
              rawSourceAccordionTitle: detailCopy.rawSourceAccordionTitle,
              copySourceLabel: detailCopy.copySourceLabel,
              copiedSourceLabel: detailCopy.copiedSourceLabel,
              manifestLinkLabel: detailCopy.manifestLinkLabel,
              sha256Label: detailCopy.sha256Label,
              licenseLabel: detailCopy.licenseLabel,
              executionModeLabel: detailCopy.executionModeLabel,
              riskCeilingLabel: detailCopy.riskCeilingLabel,
              readOnlyValue: detailCopy.readOnlyValue,
              viewRawLabel: detailCopy.viewRawLabel,
              keyIdLabel: copy.keyIdLabel,
              seqLabel: copy.seqLabel,
            }}
          />
        </div>
      </section>

      {/* Related Skills Grid */}
      <section className="mx-auto max-w-[1120px] px-5 pt-4 pb-20 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[clamp(1.65rem,3.2vw,2.2rem)] font-semibold tracking-[-0.03em] text-[#141821] dark:text-[#f2f4f8]">
            {detailCopy.relatedHeading}
          </h2>
          <Link
            href={meta.skillsHref}
            className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#1b5cff] transition hover:underline dark:text-[#7aa8ff]"
          >
            <ArrowLeftIcon size={15} />
            <span>{detailCopy.browseAllLabel}</span>
          </Link>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {related.map((item) => {
            const relStarter = item.sourceKind === 'starter';
            return (
              <Link
                key={item.name}
                href={item.detailHref}
                className="ceramic-card group flex flex-col justify-between rounded-[24px] p-6 transition duration-200 hover:border-[#1b5cff]/45 hover:bg-[#fcfbf9] hover:shadow-[0_20px_50px_-28px_rgba(27,92,255,0.22)] dark:hover:border-[#5b8eff]/60 dark:hover:bg-[#222836]"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13.5px]">
                    <span className="font-semibold text-[#1b5cff] dark:text-[#7aa8ff]">
                      {item.appLabel}
                    </span>
                    <span className="font-medium text-[#687080] dark:text-[#848ea3]">
                      {formatOsText(item.os)}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[18.5px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#141821] transition group-hover:text-[#1b5cff] dark:text-[#f2f4f8] dark:group-hover:text-[#7aa8ff]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#4e5666] dark:text-[#9ba4b5]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#d5d1c8] pt-4 text-[13.5px] dark:border-[#262d3c]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#687080] dark:text-[#848ea3]">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        relStarter
                          ? 'bg-emerald-500 dark:bg-emerald-400'
                          : 'bg-[#1b5cff] dark:bg-[#5b8eff]'
                      }`}
                    />
                    <span>{relStarter ? copy.sourceStarterBadge : copy.sourceCatalogBadge}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 font-semibold text-[#141821] transition group-hover:text-[#1b5cff] dark:text-[#f2f4f8] dark:group-hover:text-[#7aa8ff]">
                    <span>{copy.viewDetailsLabel}</span>
                    <ArrowRightIcon
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </ComplianceShell>
  );
}
