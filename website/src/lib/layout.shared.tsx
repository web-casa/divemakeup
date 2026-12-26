import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, getLocalizedPath, latestVersion, releasesUrl, repoUrl } from './shared';
import { BrandLogo } from '@/components/brand-logo';
import {
  BookBookmarkIcon,
  JusticeScaleIcon,
  PlugCircleIcon,
  LayersMinimalisticIcon,
  DownloadMinimalisticIcon,
} from '@/components/icons/solar';
import type { Locale } from './i18n';

export function baseOptions(locale: Locale = 'en'): BaseLayoutProps {
  const isZh = locale === 'zh';

  return {
    nav: {
      url: getLocalizedPath(locale, '/'),
      title: (
        <span className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-fd-foreground">
          <BrandLogo className="size-7 shrink-0" />
          <span className="text-[15px] font-bold tracking-[-0.02em]">{appName}</span>
          <span className="hidden items-center rounded-full border border-[#d3cfc6] bg-[#f8f7f4] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#1b5cff] tabular-nums sm:inline-flex dark:border-[#2e3647] dark:bg-[#1b202b] dark:text-[#7aa8ff]">
            v{latestVersion}
          </span>
        </span>
      ),
    },
    links: [
      {
        icon: <BookBookmarkIcon size={17} />,
        text: isZh ? '文档' : 'Docs',
        url: getLocalizedPath(locale, '/docs'),
        active: 'nested-url',
      },
      {
        icon: <JusticeScaleIcon size={17} />,
        text: isZh ? 'Skydive 对比' : 'vs Skydive',
        url: getLocalizedPath(locale, '/docs/getting-started/skydive-comparison'),
        active: 'nested-url',
      },
      {
        icon: <PlugCircleIcon size={17} />,
        text: isZh ? 'MCP 集成' : 'MCP',
        url: getLocalizedPath(locale, '/docs/mcp/setup'),
        active: 'nested-url',
      },
      {
        icon: <LayersMinimalisticIcon size={17} />,
        text: isZh ? '安全架构' : 'Architecture',
        url: getLocalizedPath(locale, '/docs/architecture/overview'),
        active: 'nested-url',
      },
      {
        icon: <DownloadMinimalisticIcon size={17} />,
        text: isZh ? '下载' : 'Releases',
        url: releasesUrl,
        external: true,
      },
    ],
    githubUrl: repoUrl,
  };
}
