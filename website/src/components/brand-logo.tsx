import { useId, type SVGProps } from 'react';

/**
 * Official Dive Makeup software icon (1:1 match with packaging/assets/logo.svg & icon-1024.png):
 * Glacier light squircle + sky-to-cobalt open guidance ring + rounded pointer dart.
 */
export function BrandLogo(props: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/:/g, '');
  const bgId = `dm-bg-${uid}`;
  const ringId = `dm-ring-${uid}`;
  const cursorId = `dm-cursor-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id={bgId} x1="80" y1="40" x2="432" y2="472" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#FAFDFE" />
          <stop offset="100%" stopColor="#F1F6FC" />
        </linearGradient>
        <linearGradient id={ringId} x1="130" y1="130" x2="352" y2="372" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#58C1F8" />
          <stop offset="48%" stopColor="#3C83F6" />
          <stop offset="100%" stopColor="#3052DF" />
        </linearGradient>
        <linearGradient id={cursorId} x1="248" y1="248" x2="386" y2="386" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4CA9F6" />
          <stop offset="52%" stopColor="#3771EF" />
          <stop offset="100%" stopColor="#2E50DC" />
        </linearGradient>
      </defs>
      <path
        d="M 138.50 40.00 L 373.50 40.00 C 430.63 40.00 472.00 81.37 472.00 138.50 L 472.00 373.50 C 472.00 430.63 430.63 472.00 373.50 472.00 L 138.50 472.00 C 81.37 472.00 40.00 430.63 40.00 373.50 L 40.00 138.50 C 40.00 81.37 81.37 40.00 138.50 40.00 Z"
        fill={`url(#${bgId})`}
        stroke="#DCE7F5"
        strokeWidth="8"
      />
      <path
        d="M 251.95 357.72 A 114.00 114.00 0 1 1 357.72 251.95"
        stroke={`url(#${ringId})`}
        strokeWidth="28"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 267.11 252.38 A 11.50 11.50 0 0 0 252.38 267.11 L 293.31 380.02 A 11.50 11.50 0 0 0 314.21 381.61 L 336.03 341.61 A 14.00 14.00 0 0 1 341.61 336.03 L 381.61 314.21 A 11.50 11.50 0 0 0 380.02 293.31 Z"
        fill={`url(#${cursorId})`}
      />
    </svg>
  );
}
