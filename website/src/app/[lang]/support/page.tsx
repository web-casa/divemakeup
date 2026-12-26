import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SupportPageView } from '@/components/compliance/support-page-view';
import { buildSupportMetadata } from '@/lib/compliance-metadata';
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
  return buildSupportMetadata(lang);
}

export default async function LocalizedSupportPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isSiteLocale(lang)) notFound();
  return <SupportPageView locale={lang} />;
}
