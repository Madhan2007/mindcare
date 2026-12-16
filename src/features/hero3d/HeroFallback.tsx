import { useId, type SVGProps } from 'react';
import { cn } from '@/lib/cn';

/**
 * Static editorial artwork mirroring the "Still Bloom" 3D sculpture silhouette.
 * Shown before WebGL hydration, when WebGL is unavailable, and under
 * `prefers-reduced-motion`. Decorative only (`aria-hidden="true"`).
 */
export function HeroFallback({ className }: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/:/g, '');
  const bgId = `${uid}-bg`;
  const loopOuterId = `${uid}-outer`;
  const loopMidId = `${uid}-mid`;
  const glowId = `${uid}-glow`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 680"
      preserveAspectRatio="xMidYMid slice"
      className={cn('block h-full w-full', className)}
    >
      <defs>
        <linearGradient id={bgId} x1="0.1" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#E9EEE7" />
          <stop offset="55%" stopColor="#F4EBDD" />
          <stop offset="100%" stopColor="#EDE1CF" />
        </linearGradient>
        <linearGradient id={loopOuterId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#718675" stopOpacity="0.82" />
          <stop offset="55%" stopColor="#4F6557" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#D8BFA7" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id={loopMidId} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FFFCF6" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#718675" stopOpacity="0.58" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="42%" r="48%">
          <stop offset="0%" stopColor="#FFFCF6" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#D8BFA7" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#D8BFA7" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="600" height="680" fill={`url(#${bgId})`} />
      <circle cx="315" cy="275" r="210" fill={`url(#${glowId})`} />

      {/* Subtle architectural window light & arch halo */}
      <path
        d="M126 520V288C126 192 204 114 300 114C396 114 474 192 474 288V520"
        fill="none"
        stroke="#30483B"
        strokeOpacity="0.1"
        strokeWidth="1.5"
      />
      <circle cx="425" cy="154" r="46" fill="#D8BFA7" fillOpacity="0.34" />

      {/* Ground plinth ellipse */}
      <ellipse cx="300" cy="498" rx="164" ry="26" fill="#FFFCF6" fillOpacity="0.76" />
      <ellipse
        cx="300"
        cy="498"
        rx="164"
        ry="26"
        fill="none"
        stroke="#30483B"
        strokeOpacity="0.12"
        strokeWidth="1.5"
      />

      {/* Still Bloom nested organic loops */}
      <path
        d="M302 152C384 156 444 226 436 306C428 386 352 440 272 428C192 416 156 340 174 264C192 188 248 150 302 152Z"
        fill="none"
        stroke={`url(#${loopOuterId})`}
        strokeWidth="24"
        strokeLinecap="round"
      />
      <path
        d="M294 196C358 188 408 242 396 306C384 370 320 404 260 390C200 376 184 316 206 260C228 204 256 200 294 196Z"
        fill="none"
        stroke={`url(#${loopMidId})`}
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M304 240C342 238 368 270 360 310C352 348 314 368 278 358C242 348 232 308 248 274C264 240 282 242 304 240Z"
        fill="none"
        stroke="#30483B"
        strokeOpacity="0.78"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* River pebbles at base */}
      <ellipse cx="192" cy="488" rx="34" ry="18" fill="#30483B" fillOpacity="0.78" />
      <ellipse cx="404" cy="486" rx="40" ry="20" fill="#718675" fillOpacity="0.72" />
      <ellipse cx="308" cy="502" rx="26" ry="13" fill="#D8BFA7" fillOpacity="0.88" />
    </svg>
  );
}
