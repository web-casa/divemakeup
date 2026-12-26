import type { Metadata } from 'next';
import { SkillsPageView } from '@/components/skills/skills-page-view';
import { buildSkillsMetadata } from '@/lib/compliance-metadata';

export const metadata: Metadata = buildSkillsMetadata('en');

export default function SkillsPage() {
  return <SkillsPageView locale="en" />;
}
