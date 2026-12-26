import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = join(process.cwd(), 'out');

if (!existsSync(outDir)) {
  console.error('postexport-pages: out/ directory does not exist');
  process.exit(1);
}

// 1. Expose English default locale at root `/` (HTTP 200, zero redirect hop)
const enHtml = join(outDir, 'en.html');
if (existsSync(enHtml)) {
  cpSync(enHtml, join(outDir, 'index.html'));
}
const enTxt = join(outDir, 'en.txt');
if (existsSync(enTxt)) {
  cpSync(enTxt, join(outDir, 'index.txt'));
}
const enDir = join(outDir, 'en');
if (existsSync(enDir)) {
  for (const entry of readdirSync(enDir)) {
    if (entry.startsWith('__next.') && entry.endsWith('.txt')) {
      cpSync(join(enDir, entry), join(outDir, entry));
    }
  }
}

// 2. Expose Markdown AI docs (`/docs.md`, `/docs/**/*.md`, `/zh/docs.md`, `/zh/docs/**/*.md`)
// Note: English `/docs/**` HTML & RSC `.txt` payloads are exported natively by `src/app/docs/[[...slug]]/page.tsx`;
// never overwrite `docs.txt` or `zh/docs.txt` because Next.js static export uses them for RSC flight data.
const llmsDocsFile = join(outDir, 'llms.mdx', 'docs.md');
if (existsSync(llmsDocsFile)) {
  cpSync(llmsDocsFile, join(outDir, 'docs.md'));
}
const llmsDocsDir = join(outDir, 'llms.mdx', 'docs');
if (existsSync(llmsDocsDir)) {
  mkdirSync(join(outDir, 'docs'), { recursive: true });
  cpSync(llmsDocsDir, join(outDir, 'docs'), { recursive: true });
}
const llmsZhDocsFile = join(outDir, 'llms.mdx', 'zh', 'docs.md');
if (existsSync(llmsZhDocsFile)) {
  mkdirSync(join(outDir, 'zh'), { recursive: true });
  cpSync(llmsZhDocsFile, join(outDir, 'zh', 'docs.md'));
}
const llmsZhDocsDir = join(outDir, 'llms.mdx', 'zh', 'docs');
if (existsSync(llmsZhDocsDir)) {
  mkdirSync(join(outDir, 'zh', 'docs'), { recursive: true });
  cpSync(llmsZhDocsDir, join(outDir, 'zh', 'docs'), { recursive: true });
}

// 3. Mirror compliance, catalog & skill detail pages (`/privacy`, `/support`, `/skills`, `/skills/<slug>`,
// and 8-locale equivalents) to directory index files (`<route>/index.html`) alongside Next.js `<route>.html`
// so both extensionless URLs and trailing-slash static servers resolve cleanly with HTTP 200.
const complianceLocales = ['en', 'zh', 'zh-tw', 'ja', 'de', 'ko', 'es', 'fr'];
const skillsIndexPath = join(process.cwd(), 'public', 'skills', 'v1', 'index.json');
let skillSlugs = [];
if (existsSync(skillsIndexPath)) {
  const skillsIndex = JSON.parse(readFileSync(skillsIndexPath, 'utf8'));
  skillSlugs = (skillsIndex.skills ?? []).map((skill) => skill.name).filter(Boolean);
}
const complianceRoutes = [
  'privacy',
  'support',
  'skills',
  ...skillSlugs.map((slug) => `skills/${slug}`),
  ...complianceLocales.flatMap((lang) => [
    `${lang}/privacy`,
    `${lang}/support`,
    `${lang}/skills`,
    ...skillSlugs.map((slug) => `${lang}/skills/${slug}`),
  ]),
];
for (const route of complianceRoutes) {
  const htmlFile = join(outDir, `${route}.html`);
  if (existsSync(htmlFile)) {
    const dirPath = join(outDir, route);
    mkdirSync(dirPath, { recursive: true });
    cpSync(htmlFile, join(dirPath, 'index.html'));
  }
}

// 4. Write Cloudflare Pages _headers for clean caching and security headers
const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/screenshots/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800

/diagrams/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800

/api/search
  Content-Type: application/json; charset=utf-8
  Cache-Control: public, max-age=3600

/skills/v1/release.json
  Content-Type: application/json; charset=utf-8
  Cache-Control: public, max-age=60, must-revalidate

/skills/v1/index.json
  Content-Type: application/json; charset=utf-8
  Cache-Control: public, max-age=60, must-revalidate

/skills/v1/revoked.json
  Content-Type: application/json; charset=utf-8
  Cache-Control: public, max-age=60, must-revalidate

/skills/v1/release.json.sig
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=60, must-revalidate

/skills/v1/index.json.sig
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=60, must-revalidate

/skills/v1/revoked.json.sig
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=60, must-revalidate

/skills/v1/packages/*
  Cache-Control: public, max-age=31536000, immutable
`;

writeFileSync(join(outDir, '_headers'), headers, 'utf8');
console.log(
  `postexport-pages: prepared Cloudflare Pages out/ with 8-locale homepages, privacy, support, skills catalog, and ${skillSlugs.length * (complianceLocales.length + 1)} skill detail mirrors (${skillSlugs.length} skills), 2-locale docs (/docs, /zh/docs), markdown, signed skills registry headers, and _headers.`,
);
