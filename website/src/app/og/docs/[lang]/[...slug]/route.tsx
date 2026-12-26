import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { source } from '@/lib/source';
import { notFound } from 'next/navigation';
import { generateOGImage } from 'fumadocs-ui/og';
import { appName, getPageImageUrl } from '@/lib/shared';
import { isLocale } from '@/lib/i18n';

export const revalidate = false;

const CJK_FONT_CANDIDATES = [
  '/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf',
  '/usr/share/fonts/truetype/wqy/wqy-microhei.ttc',
];

let cachedCjkFont: Promise<ArrayBuffer | null> | null = null;

function loadLocalCjkFont(): Promise<ArrayBuffer | null> {
  if (!cachedCjkFont) {
    cachedCjkFont = (async () => {
      for (const candidate of CJK_FONT_CANDIDATES) {
        if (existsSync(/*turbopackIgnore: true*/ candidate)) {
          const buf = await readFile(/*turbopackIgnore: true*/ candidate);
          return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
        }
      }
      return null;
    })();
  }
  return cachedCjkFont;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ lang: string; slug: string[] }> },
) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const pageSlugs = slug.slice(0, -1);
  const page = source.getPage(pageSlugs, lang);
  if (!page) notFound();

  if (lang === 'zh') {
    const cjkFont = await loadLocalCjkFont();
    if (cjkFont) {
      return generateOGImage({
        title: page.data.title,
        description: page.data.description,
        site: `${appName} · dive.makeup`,
        primaryColor: '#1B5CFF',
        primaryTextColor: '#F8F7F4',
        fonts: [
          {
            name: 'CJKFallback',
            data: cjkFont,
            style: 'normal',
            weight: 400,
          },
        ],
      });
    }

    const enFallback = source.getPage(pageSlugs, 'en');
    return generateOGImage({
      title: enFallback?.data.title ?? appName,
      description: enFallback?.data.description,
      site: `${appName} · dive.makeup`,
      primaryColor: '#1B5CFF',
      primaryTextColor: '#F8F7F4',
    });
  }

  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    site: `${appName} · dive.makeup`,
    primaryColor: '#1B5CFF',
    primaryTextColor: '#F8F7F4',
  });
}

export function generateStaticParams() {
  return source.getPages().map((page) => {
    const info = getPageImageUrl(page);
    return {
      lang: info.locale,
      slug: info.segments,
    };
  });
}
