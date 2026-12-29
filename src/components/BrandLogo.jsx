/**
 * Vector recreation of the GBO Prime Construction logo inspired directly
 * by the official brand identity banner (curved gold ring, skyline towers,
 * pitched roof, bold GBO lettering with gold slash, PRIME accent, CONSTRUCTION).
 */
export function BrandMark({ className = 'w-11 h-11' }) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gboGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFC928" />
          <stop offset="55%" stopColor="#F8B900" />
          <stop offset="100%" stopColor="#D99B00" />
        </linearGradient>
      </defs>
      {/* Curved gold architectural arc */}
      <path
        d="M22 50C20 26 37 10 60 10C83 10 100 26 98 50"
        stroke="url(#gboGoldGrad)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Left tower */}
      <path d="M38 50V26L47 22V50H38Z" fill="#071B42" />
      <path d="M45 50V25L49 23V50H45Z" fill="url(#gboGoldGrad)" />
      {/* Center tallest skyscraper */}
      <path d="M51 50V14L61 9V50H51Z" fill="url(#gboGoldGrad)" />
      <path d="M61 50V9L69 15V50H61Z" fill="#071B42" />
      {/* Right tower */}
      <path d="M72 50V24L81 28V50H72Z" fill="#071B42" />
      <path d="M72 50V24L75.5 25.5V50H72Z" fill="url(#gboGoldGrad)" />
      {/* Architectural pitched roof */}
      <path
        d="M12 62L60 44L108 62L101 66L60 51L19 66L12 62Z"
        fill="#071B42"
      />
      <path
        d="M15 65L60 48.5L105 65"
        stroke="url(#gboGoldGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* 4-pane window */}
      <rect x="54.5" y="57" width="4.5" height="4.5" fill="#071B42" />
      <rect x="61" y="57" width="4.5" height="4.5" fill="#071B42" />
      <rect x="54.5" y="63.5" width="4.5" height="4.5" fill="#071B42" />
      <rect x="61" y="63.5" width="4.5" height="4.5" fill="#071B42" />
      {/* Ground gold swoosh */}
      <path
        d="M24 77C48 72 72 72 96 77"
        stroke="url(#gboGoldGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function BrandLogoFull({ theme = 'dark', className = '' }) {
  const isLightText = theme === 'light';
  const primaryFill = isLightText ? '#FFFFFF' : '#071B42';
  const subTextColor = isLightText ? 'text-slate-200' : 'text-[#071B42]';

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 280 148"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="GBO Prime Construction Logo"
      >
        <defs>
          <linearGradient id={`logoGold-${theme}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFC928" />
            <stop offset="50%" stopColor="#F8B900" />
            <stop offset="100%" stopColor="#E0A600" />
          </linearGradient>
        </defs>
        {/* Emblem arc */}
        <path
          d="M90 52C88 23 111 6 140 6C169 6 192 23 190 52"
          stroke={`url(#logoGold-${theme})`}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Towers */}
        <path d="M113 48V23L123 19V48H113Z" fill={primaryFill} />
        <path d="M123 48V20L127 22V48H123Z" fill={`url(#logoGold-${theme})`} />
        <path d="M130 48V11L141 6V48H130Z" fill={`url(#logoGold-${theme})`} />
        <path d="M141 48V6L151 12V48H141Z" fill={primaryFill} />
        <path d="M155 48V22L166 26V48H155Z" fill={primaryFill} />
        <path d="M155 48V22L159 23.5V48H155Z" fill={`url(#logoGold-${theme})`} />
        {/* Roof */}
        <path d="M74 59L140 37L206 59L198 63L140 44L82 63L74 59Z" fill={primaryFill} />
        <path
          d="M84 62L140 43.5L196 62"
          stroke={`url(#logoGold-${theme})`}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* 4-pane window */}
        <rect x="134.5" y="54" width="4.5" height="4.5" fill={primaryFill} />
        <rect x="141" y="54" width="4.5" height="4.5" fill={primaryFill} />
        <rect x="134.5" y="60.5" width="4.5" height="4.5" fill={primaryFill} />
        <rect x="141" y="60.5" width="4.5" height="4.5" fill={primaryFill} />

        {/* GBO Wordmark */}
        <text
          x="140"
          y="108"
          textAnchor="middle"
          fill={primaryFill}
          fontFamily="Outfit, sans-serif"
          fontWeight="800"
          fontSize="58"
          letterSpacing="6"
        >
          GBO
        </text>
        {/* Subtle signature gold slash inside G */}
        <path d="M62 108L76 92L83 92L69 108H62Z" fill={`url(#logoGold-${theme})`} />

        {/* Flanking gold lines + PRIME */}
        <line x1="22" y1="125" x2="90" y2="125" stroke={`url(#logoGold-${theme})`} strokeWidth="2.6" />
        <text
          x="140"
          y="132"
          textAnchor="middle"
          fill="#F8B900"
          fontFamily="Outfit, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="5"
        >
          PRIME
        </text>
        <line x1="190" y1="125" x2="258" y2="125" stroke={`url(#logoGold-${theme})`} strokeWidth="2.6" />
      </svg>
      <span
        className={`font-display font-bold tracking-[0.2em] text-sm uppercase -mt-1 ${subTextColor}`}
      >
        Construction
      </span>
      <span
        className={`italic text-xs font-medium mt-0.5 ${
          isLightText ? 'text-[#FFC928]' : 'text-[#0A2455]'
        }`}
      >
        Building Excellence. Delivering Quality.
      </span>
    </div>
  );
}
