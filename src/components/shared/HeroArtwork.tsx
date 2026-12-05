/**
 * Warm, abstract editorial artwork for the homepage hero.
 * Deliberately avoids stock photography, identifiable faces and clinical imagery.
 */
export function HeroArtwork({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 660"
      className={className}
      role="img"
      aria-label="Abstract illustration of two overlapping conversation shapes, a leafy branch and a warm arch"
      focusable="false"
    >
      <defs>
        <linearGradient id="hero-arch-bg" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#E9EEE7" />
          <stop offset="58%" stopColor="#F4EBDD" />
          <stop offset="100%" stopColor="#EDE1CF" />
        </linearGradient>
        <linearGradient id="hero-window" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFFCF6" />
          <stop offset="100%" stopColor="#D8BFA7" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="hero-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#718675" />
          <stop offset="100%" stopColor="#4F6557" />
        </linearGradient>
      </defs>

      <path
        d="M32 656V300C32 147.8 147.8 24 304 24S576 147.8 576 300v356Z"
        fill="url(#hero-arch-bg)"
        transform="translate(-32)"
      />

      {/* Window light */}
      <path
        d="M132 92h142a26 26 0 0 1 26 26v168H132Z"
        fill="url(#hero-window)"
        opacity="0.9"
      />
      <path
        d="M132 92h142a26 26 0 0 1 26 26v168H132Z"
        fill="none"
        stroke="#30483B"
        strokeOpacity="0.14"
        strokeWidth="2.5"
      />
      <path d="M216 92v194M132 192h168" stroke="#30483B" strokeOpacity="0.1" strokeWidth="2" />

      {/* Sun */}
      <circle cx="424" cy="136" r="58" fill="#D8BFA7" fillOpacity="0.5" />
      <circle cx="424" cy="136" r="34" fill="#FFFCF6" fillOpacity="0.7" />

      {/* Conversation shapes */}
      <g transform="translate(104 300)">
        <path
          d="M0 44C0 19.7 19.7 0 44 0h188c24.3 0 44 19.7 44 44v82c0 24.3-19.7 44-44 44H92l-46 34v-34H44C19.7 170 0 150.3 0 126Z"
          fill="#FFFCF6"
          stroke="#30483B"
          strokeOpacity="0.08"
          strokeWidth="2"
        />
        <g fill="#30483B" fillOpacity="0.35">
          <rect x="40" y="46" width="146" height="10" rx="5" />
          <rect x="40" y="70" width="118" height="10" rx="5" />
          <rect x="40" y="94" width="86" height="10" rx="5" />
        </g>
      </g>

      <g transform="translate(262 430)">
        <path
          d="M0 38C0 17 17 0 38 0h174c21 0 38 17 38 38v58c0 21-17 38-38 38h-60l-38 30v-30h-76C17 134 0 117 0 96Z"
          fill="#30483B"
        />
        <g fill="#FFFCF6" fillOpacity="0.72">
          <rect x="34" y="36" width="126" height="9" rx="4.5" />
          <rect x="34" y="58" width="96" height="9" rx="4.5" />
          <rect x="34" y="80" width="62" height="9" rx="4.5" />
        </g>
      </g>

      {/* Leafy branch */}
      <g transform="translate(388 352)">
        <path
          d="M20 210c24-70 40-126 74-176"
          fill="none"
          stroke="#4F6557"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M72 64c22-4 40 6 48 28-24 6-44-4-48-28Z" fill="url(#hero-leaf)" opacity="0.9" />
        <path d="M56 98c-22 2-36 16-38 40 24 0 40-14 38-40Z" fill="url(#hero-leaf)" opacity="0.75" />
        <path d="M92 104c24-2 40 10 44 34-26 2-44-10-44-34Z" fill="url(#hero-leaf)" opacity="0.8" />
        <path d="M46 148c-22 4-34 20-32 44 22-2 36-18 32-44Z" fill="url(#hero-leaf)" opacity="0.7" />
        <path d="M74 150c20-2 34 10 36 34-22 0-36-12-36-34Z" fill="url(#hero-leaf)" opacity="0.85" />
        <path d="M60 186c-18 0-30 12-32 34 20 0 34-12 32-34Z" fill="url(#hero-leaf)" opacity="0.6" />
      </g>

      {/* Ground line and small cup */}
      <path
        d="M96 592h368"
        stroke="#30483B"
        strokeOpacity="0.12"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g transform="translate(216 548)">
        <path d="M0 0h46v20a20 20 0 0 1-20 20H20A20 20 0 0 1 0 20Z" fill="#D8BFA7" />
        <path d="M46 8h10a12 12 0 0 1 0 24H46" fill="none" stroke="#D8BFA7" strokeWidth="4" />
        <path d="M10-14c-4-8 8-10 4-18M26-14c-4-8 8-10 4-18" stroke="#718675" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.65" />
      </g>
    </svg>
  );
}
