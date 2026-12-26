import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SkillDetailView } from '@/components/skills/skill-detail-view';
import { buildSkillDetailMetadata } from '@/lib/compliance-metadata';
import { SITE_LOCALES, isSiteLocale } from '@/lib/site-locales';
import { getAllSkillSlugs } from '@/lib/skills-registry';

export function generateStaticParams() {
  const slugs = getAllSkillSlugs();
  return SITE_LOCALES.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isSiteLocale(lang) || !getAllSkillSlugs().includes(slug)) notFound();
  return buildSkillDetailMetadata(lang, slug);
}

export default async function LocalizedSkillDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isSiteLocale(lang) || !getAllSkillSlugs().includes(slug)) notFound();
  return <SkillDetailView locale={lang} slug={slug} />;
}
