import { NextFetchEvent, NextRequest, NextResponse } from 'next/server';
import { createI18nMiddleware } from 'fumadocs-core/i18n/middleware';
import { isMarkdownPreferred, rewritePath } from 'fumadocs-core/negotiation';
import { docsRoute } from '@/lib/shared';
import { i18n } from '@/lib/i18n';

const i18nMiddleware = createI18nMiddleware(i18n);

const { rewrite: rewriteEnDocs } = rewritePath(
  `${docsRoute}{/*path}`,
  `/llms.mdx${docsRoute}{/*path}.md`,
);

const { rewrite: rewriteZhDocs } = rewritePath(
  `/zh${docsRoute}{/*path}`,
  `/llms.mdx/zh${docsRoute}{/*path}.md`,
);

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;

  if (isMarkdownPreferred(request) && !/\.(md|txt)$/.test(pathname)) {
    const rewritten = rewriteZhDocs(pathname) || rewriteEnDocs(pathname);
    if (rewritten) {
      return NextResponse.rewrite(new URL(rewritten, request.nextUrl), {
        headers: { Vary: 'Accept' },
      });
    }
  }

  return i18nMiddleware(request, event);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|og|llms\\.txt|llms-full\\.txt|llms\\.mdx|brand|diagrams|sitemap\\.xml|robots\\.txt|favicon\\.ico|icon\\.png|apple-icon\\.png|.*\\.(?:md|txt|svg|png|jpg|jpeg|webp|ico|xml|json)$).*)',
  ],
};
