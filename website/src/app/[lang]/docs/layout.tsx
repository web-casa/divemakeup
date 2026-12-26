import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { baseOptions } from '@/lib/layout.shared';
import { notFound } from 'next/navigation';

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>;
  children: ReactNode;
}) {
  const { lang } = await params;
  if (lang !== 'zh') notFound();

  const opts = baseOptions(lang);

  return (
    <DocsLayout
      tree={source.getPageTree(lang)}
      {...opts}
      sidebar={{
        defaultOpenLevel: 1,
        footer: (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-fd-muted-foreground">
            <Link href="/zh/privacy" className="transition hover:text-fd-foreground">
              隐私政策
            </Link>
            <Link href="/zh/support" className="transition hover:text-fd-foreground">
              技术支持
            </Link>
          </div>
        ),
      }}
    >
      {children}
    </DocsLayout>
  );
}
