import type { Metadata } from 'next';
import { PrivacyPageView } from '@/components/compliance/privacy-page-view';
import { buildPrivacyMetadata } from '@/lib/compliance-metadata';

export const metadata: Metadata = buildPrivacyMetadata('en');

export default function PrivacyPage() {
  return <PrivacyPageView locale="en" />;
}
