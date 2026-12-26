import { useId, type SVGProps } from 'react';

/**
 * Official Dive Makeup Xiaoqian (小潜) software icon
 * (1:1 match with packaging/assets/logo.svg & icon-1024.png):
 * Deep/Shallow water squircle + Xiaoqian diving mascot + waves & bubbles.
 */
export function BrandLogo(props: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/:/g, '');
  const waterId = `dm-water-${uid}`;
  const frameId = `dm-frame-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id={waterId} x1="232" y1="40" x2="280" y2="472" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BEEFF2" />
          <stop offset="50%" stopColor="#68CCDA" />
          <stop offset="100%" stopColor="#18809C" />
        </linearGradient>
        <clipPath id={frameId}>
          <path d="M 138.50 40.00 L 373.50 40.00 C 430.63 40.00 472.00 81.37 472.00 138.50 L 472.00 373.50 C 472.00 430.63 430.63 472.00 373.50 472.00 L 138.50 472.00 C 81.37 472.00 40.00 430.63 40.00 373.50 L 40.00 138.50 C 40.00 81.37 81.37 40.00 138.50 40.00 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${frameId})`}>
        <rect x="40" y="40" width="432" height="432" fill={`url(#${waterId})`} />
        <g transform="translate(87.6 88.2) scale(2.9)">
          <path d="M98 60 V18 Q98 10 90 10" stroke="#FF8A1F" strokeWidth="9.6" strokeLinecap="round" fill="none" />
          <circle cx="56" cy="62" r="48" fill="#4A94FF" />
          <path d="M18 88 C27 102 41 110 56 110 C72 110 87 102 96 89 Q58 105 18 88 Z" fill="#2F75E6" />
          <path d="M10 50 H20 M92 50 H102" stroke="#FF8A1F" strokeWidth="8" strokeLinecap="round" />
          <rect x="19" y="29" width="74" height="42" rx="20" fill="#FF8A1F" />
          <rect x="25" y="35" width="62" height="30" rx="14" fill="#EAFAFF" />
          <circle cx="44" cy="50" r="5.2" fill="#10264D" />
          <circle cx="68" cy="50" r="5.2" fill="#10264D" />
          <circle cx="45.8" cy="48" r="1.7" fill="#FFFFFF" />
          <circle cx="69.8" cy="48" r="1.7" fill="#FFFFFF" />
          <path d="M49 80 Q56 88 63 80" stroke="#10264D" strokeWidth="4.8" strokeLinecap="round" fill="none" />
        </g>
        <path d="M40 372 q47.5 -18 95 0 t95 0 t95 0 t95 0 t95 0 V472 H40 Z" fill="#38B0C6" fillOpacity="0.86" />
        <path d="M40 372 q47.5 -18 95 0 t95 0 t95 0 t95 0 t95 0" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="6" fill="none" />
        <path d="M40 414 q37.5 -14 75 0 t75 0 t75 0 t75 0 t75 0 t75 0 V472 H40 Z" fill="#167A96" />
        <circle cx="414" cy="134" r="14" fill="#FFFFFF" fillOpacity="0.25" stroke="#FFFFFF" strokeWidth="4.8" />
        <circle cx="430" cy="100" r="8" fill="#FFFFFF" fillOpacity="0.25" stroke="#FFFFFF" strokeWidth="4.8" />
      </g>
    </svg>
  );
}
