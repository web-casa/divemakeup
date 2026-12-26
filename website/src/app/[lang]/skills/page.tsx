import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SkillsPageView } from '@/components/skills/skills-page-view';
import { buildSkillsMetadata } from '@/lib/compliance-metadata';
import { SITE_LOCALES, isSiteLocale } from '@/lib/site-locales';

export function generateStaticParams() {
  return SITE_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isSiteLocale(lang)) notFound();
  return buildSkillsMetadata(lang);
}

export default async function LocalizedSkillsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isSiteLocale(lang)) notFound();
  return <SkillsPageView locale={lang} />;
}
