import type { Metadata } from 'next';
import { SupportPageView } from '@/components/compliance/support-page-view';
import { buildSupportMetadata } from '@/lib/compliance-metadata';

export const metadata: Metadata = buildSupportMetadata('en');

export default function SupportPage() {
  return <SupportPageView locale="en" />;
}
