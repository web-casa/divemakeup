import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SkillDetailView } from '@/components/skills/skill-detail-view';
import { buildSkillDetailMetadata } from '@/lib/compliance-metadata';
import { getAllSkillSlugs } from '@/lib/skills-registry';

export function generateStaticParams() {
  return getAllSkillSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const slugs = getAllSkillSlugs();
  if (!slugs.includes(slug)) notFound();
  return buildSkillDetailMetadata('en', slug);
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getAllSkillSlugs().includes(slug)) notFound();
  return <SkillDetailView locale="en" slug={slug} />;
}
