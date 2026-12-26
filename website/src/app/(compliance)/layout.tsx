import { RootProvider } from 'fumadocs-ui/provider/next';
import type { ReactNode } from 'react';
import { i18nUI } from '@/lib/i18n';
import { StaticSearchDialog } from '@/components/static-search-dialog';
import { fontVariablesClassName } from '@/lib/fonts';
import '../global.css';

export default function ComplianceRootLayout({ children }: { children: ReactNode }) {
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
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
