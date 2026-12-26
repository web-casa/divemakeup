import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { ImageResponse } from 'next/og';
import { latestVersion } from '@/lib/shared';

const CJK_FONT_PATH = '/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf';

export const revalidate = false;

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'zh' }];
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ lang: string }> },
) {
  const { lang } = await context.params;
  const isZh = lang === 'zh';

  let cjkFont: ArrayBuffer | null = null;
  if (isZh && existsSync(/*turbopackIgnore: true*/ CJK_FONT_PATH)) {
    const buf = await readFile(/*turbopackIgnore: true*/ CJK_FONT_PATH);
    cjkFont = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
  }

  const useZhCopy = isZh && Boolean(cjkFont);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(145deg, #F3F1EC 0%, #ECEAE4 58%, #E4E1D9 100%)',
          color: '#141821',
          fontFamily: useZhCopy ? 'CJKFallback, sans-serif' : 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <svg width="64" height="64" viewBox="0 0 512 512" fill="none">
              <path
                d="M 138.50 40.00 L 373.50 40.00 C 430.63 40.00 472.00 81.37 472.00 138.50 L 472.00 373.50 C 472.00 430.63 430.63 472.00 373.50 472.00 L 138.50 472.00 C 81.37 472.00 40.00 430.63 40.00 373.50 L 40.00 138.50 C 40.00 81.37 81.37 40.00 138.50 40.00 Z"
                fill="#F8F7F4"
                stroke="#D3CFC6"
                strokeWidth="12"
              />
              <path
                d="M 251.95 357.72 A 114.00 114.00 0 1 1 357.72 251.95"
                stroke="#1B5CFF"
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 267.11 252.38 A 11.50 11.50 0 0 0 252.38 267.11 L 293.31 380.02 A 11.50 11.50 0 0 0 314.21 381.61 L 336.03 341.61 A 14.00 14.00 0 0 1 341.61 336.03 L 381.61 314.21 A 11.50 11.50 0 0 0 380.02 293.31 Z"
                fill="#1B5CFF"
              />
            </svg>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '9px 20px',
                borderRadius: '999px',
                background: '#F8F7F4',
                border: '1.5px solid #D3CFC6',
                fontSize: '20px',
                fontWeight: 600,
                color: '#141821',
              }}
            >
              <span>Apache-2.0</span>
              <span style={{ color: '#9BA3B4' }}>·</span>
              <span style={{ color: '#1B5CFF' }}>v{latestVersion}</span>
              <span style={{ color: '#9BA3B4' }}>·</span>
              <span>dive.makeup</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              padding: '8px 18px',
              borderRadius: '999px',
              background: '#1B5CFF',
              color: '#FFFFFF',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            {useZhCopy ? '北欧极光陶釉' : 'Sculpted Ceramic'}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '68px', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.06, color: '#141821' }}>
            Dive Makeup
          </div>
          <div style={{ fontSize: '30px', fontWeight: 500, color: '#4A5262', lineHeight: 1.38, maxWidth: '980px' }}>
            {useZhCopy
              ? '开源跨平台 Skydive 替代方案 — 100% Go + MyGo 原生 GPU 实时屏幕教学伙伴与可控 AI 桌面协作引擎'
              : 'Open-Source Cross-Platform Skydive Alternative — 100% Go + MyGo Native GPU Real-Time Visual Desktop Tutor & Controllable AI Computer Use'}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          {[
            { label: '~30 MB RAM', sub: 'Native GPU UI' },
            { label: 'M1 Read-Only', sub: 'Zero OS Write Links' },
            { label: 'macOS · Win · Linux', sub: 'BYOK & Go MCP 2.0' },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '16px 24px',
                borderRadius: '18px',
                background: '#F8F7F4',
                border: '1.5px solid #D3CFC6',
              }}
            >
              <div style={{ fontSize: '22px', fontWeight: 700, color: '#1B5CFF' }}>{item.label}</div>
              <div style={{ fontSize: '16px', color: '#4E5666', marginTop: '4px' }}>{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      ...(cjkFont
        ? {
            fonts: [
              {
                name: 'CJKFallback',
                data: cjkFont,
                style: 'normal',
                weight: 400,
              },
            ],
          }
        : {}),
    },
  );
}
