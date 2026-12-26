import { source } from '@/lib/source';
import { buildDocsMetadata, renderDocsPage } from '@/lib/docs-page-shared';
import type { Metadata } from 'next';

export default async function EnglishDocsPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  return renderDocsPage('en', slug);
}

export function generateStaticParams() {
  return source
    .generateParams('slug', 'lang')
    .filter((entry) => entry.lang === 'en')
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildDocsMetadata('en', slug);
}
