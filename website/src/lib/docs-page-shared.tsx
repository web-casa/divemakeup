import { source } from '@/lib/source';
import { findNeighbour } from 'fumadocs-core/page-tree';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getPageImageUrl, repoUrl, siteUrl } from '@/lib/shared';
import type { Locale } from '@/lib/i18n';

export async function renderDocsPage(lang: Locale, slug?: string[]) {
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const markdownUrl = `${page.url}.md`;
  const neighbours = findNeighbour(source.getPageTree(lang), page.url);

  return (
    <DocsPage toc={toc} full={page.data.full} footer={{ items: neighbours }}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <div className="flex flex-row flex-wrap gap-2 items-center border-b border-fd-border pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={repoUrl} />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function buildDocsMetadata(lang: Locale, slug?: string[]): Promise<Metadata> {
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  const enPage = source.getPage(slug, 'en');
  const zhPage = source.getPage(slug, 'zh');
  const ogImage = getPageImageUrl(page).url;

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      type: 'article',
      url: `${siteUrl}${page.url}`,
      title: page.data.title,
      description: page.data.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: page.data.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.data.title,
      description: page.data.description,
      images: [ogImage],
    },
    alternates: {
      canonical: page.url,
      languages: {
        ...(enPage ? { en: enPage.url } : {}),
        ...(zhPage ? { 'zh-CN': zhPage.url } : {}),
        ...(enPage ? { 'x-default': enPage.url } : {}),
      },
    },
  };
}
