# Dive Makeup Website & Documentation (`dive.makeup`)

Official bilingual (English + Simplified Chinese) website and Fumadocs documentation for **[Dive Makeup](https://github.com/web-casa/divemakeup)** — the open-source, cross-platform OpenAI Skydive alternative built with 100% Go + MyGo Native GPU.

## Stack

- **Framework**: Next.js 16.5 (App Router, dynamic mode)
- **Documentation**: Fumadocs 17 (`fumadocs-core`, `fumadocs-ui`, `fumadocs-mdx`)
- **i18n**: Default English (`/` and `/docs`) + Simplified Chinese (`/zh` and `/zh/docs`) via `hideLocale: 'default-locale'`
- **Search**: Built-in multilingual server search (`/api/search`) supporting English & Chinese CJK queries
- **AI / SEO Ready**: `/llms.txt`, `/llms-full.txt`, `/docs/*.md` & `Accept: text/markdown` content negotiation, dynamic OG images (`/og/site`, `/og/docs/...`), `sitemap.xml` with bidirectional `hreflang`, `robots.txt`, and `SoftwareApplication` + `FAQPage` JSON-LD.

## Development

```bash
pnpm install
pnpm dev
```

## Type Check & Production Build

```bash
pnpm types:check
pnpm build
pnpm start
```
