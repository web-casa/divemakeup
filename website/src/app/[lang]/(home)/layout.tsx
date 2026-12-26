import type { ReactNode } from 'react';
import { isSiteLocale } from '@/lib/site-locales';
import { notFound } from 'next/navigation';

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>;
  children: ReactNode;
}) {
  const { lang } = await params;
  if (!isSiteLocale(lang)) notFound();

  return <div className="relative flex min-h-screen flex-col">{children}</div>;
}
