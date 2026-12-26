import { source } from '@/lib/source';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { buildDocsMetadata, renderDocsPage } from '@/lib/docs-page-shared';

export default async function LocalizedDocsPage({
  params,
}: {
  params: Promise<{ lang: string; slug?: string[] }>;
}) {
  const { lang, slug } = await params;
  if (lang !== 'zh') notFound();
  return renderDocsPage('zh', slug);
}

export function generateStaticParams() {
  return source
    .generateParams('slug', 'lang')
    .filter((entry) => entry.lang === 'zh');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug?: string[] }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (lang !== 'zh') notFound();
  return buildDocsMetadata('zh', slug);
}
