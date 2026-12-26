import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PrivacyPageView } from '@/components/compliance/privacy-page-view';
import { buildPrivacyMetadata } from '@/lib/compliance-metadata';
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
  return buildPrivacyMetadata(lang);
}

export default async function LocalizedPrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isSiteLocale(lang)) notFound();
  return <PrivacyPageView locale={lang} />;
}
