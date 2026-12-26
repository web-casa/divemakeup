import { RootProvider } from 'fumadocs-ui/provider/next';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { source } from '@/lib/source';
import { baseOptions } from '@/lib/layout.shared';
import { i18nUI } from '@/lib/i18n';
import { appName, siteUrl } from '@/lib/shared';
import { StaticSearchDialog } from '@/components/static-search-dialog';
import { fontVariablesClassName } from '@/lib/fonts';
import '../global.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${appName} Docs`,
    template: `%s | ${appName}`,
  },
  applicationName: appName,
};

export default function EnglishDocsRootLayout({ children }: { children: ReactNode }) {
  const opts = baseOptions('en');

  return (
    <html lang="en" className={fontVariablesClassName} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <RootProvider
          i18n={i18nUI.provider('en')}
          search={{
            SearchDialog: StaticSearchDialog,
          }}
          theme={{
            defaultTheme: 'light',
            enableSystem: false,
          }}
        >
          <DocsLayout
            tree={source.getPageTree('en')}
            {...opts}
            sidebar={{
              defaultOpenLevel: 1,
              footer: (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-fd-muted-foreground">
                  <Link href="/privacy" className="transition hover:text-fd-foreground">
                    Privacy Policy
                  </Link>
                  <Link href="/support" className="transition hover:text-fd-foreground">
                    Support
                  </Link>
                </div>
              ),
            }}
          >
            {children}
          </DocsLayout>
        </RootProvider>
      </body>
    </html>
  );
}
