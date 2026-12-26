import { notFound } from 'next/navigation';
import { isSiteLocale } from '@/lib/site-locales';
import { FlagshipV3Home } from '@/components/home/flagship-v3-home';

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isSiteLocale(lang)) notFound();

  return <FlagshipV3Home locale={lang} />;
}
