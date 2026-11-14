/**
 * Abstract, decorative clinic artwork. No stock photography or invented portraits are used in
 * this demo, so the public pages lean on calm geometric compositions instead.
 */
export function ClinicRoomScene({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 520 560"
      className={className}
      role="presentation"
      focusable="false"
    >
      <defs>
        <linearGradient id="room-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E5EDE7" />
          <stop offset="100%" stopColor="#F5F1E8" />
        </linearGradient>
        <linearGradient id="window-light" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFFEFA" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#D9BFA6" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <rect width="520" height="560" rx="34" fill="url(#room-bg)" />

      <path d="M96 62h150a30 30 0 0 1 30 30v190H96z" fill="url(#window-light)" />
      <path
        d="M96 62h150a30 30 0 0 1 30 30v190H96z"
        fill="none"
        stroke="#24483F"
        strokeOpacity="0.18"
        strokeWidth="3"
      />
      <path d="M171 62v220M96 172h180" stroke="#24483F" strokeOpacity="0.12" strokeWidth="2" />

      <path
        d="M330 250c0-44 23-74 58-86 6 44-20 76-58 86Z"
        fill="#779486"
        fillOpacity="0.55"
      />
      <path
        d="M330 250c-6-38-28-60-58-68-2 36 20 60 58 68Z"
        fill="#779486"
        fillOpacity="0.35"
      />
      <path d="M330 250v58" stroke="#24483F" strokeOpacity="0.35" strokeWidth="4" />
      <path
        d="M292 308h76l-10 74h-56z"
        fill="#D9BFA6"
        fillOpacity="0.75"
      />

      <rect x="74" y="330" width="176" height="34" rx="17" fill="#24483F" fillOpacity="0.85" />
      <rect x="92" y="364" width="34" height="88" rx="12" fill="#24483F" fillOpacity="0.6" />
      <rect x="198" y="364" width="34" height="88" rx="12" fill="#24483F" fillOpacity="0.6" />
      <rect x="66" y="448" width="188" height="16" rx="8" fill="#24483F" fillOpacity="0.4" />

      <rect x="300" y="404" width="140" height="26" rx="13" fill="#779486" fillOpacity="0.7" />
      <rect x="314" y="430" width="24" height="52" rx="10" fill="#24483F" fillOpacity="0.35" />
      <rect x="402" y="430" width="24" height="52" rx="10" fill="#24483F" fillOpacity="0.35" />

      <circle cx="392" cy="336" r="52" fill="#FFFEFA" fillOpacity="0.7" />
      <circle cx="392" cy="336" r="52" fill="none" stroke="#24483F" strokeOpacity="0.12" />

      <path
        d="M64 496h392"
        stroke="#24483F"
        strokeOpacity="0.14"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
