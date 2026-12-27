export function HeroCityGridSvg() {
  return (
    <svg
      viewBox="0 0 1440 720"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full object-cover"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="ribbon-slate" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2D3A49" stopOpacity="0.16" />
          <stop offset="50%" stopColor="#3E4E61" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#2D3A49" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="ribbon-blue" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#187FB0" stopOpacity="0.16" />
          <stop offset="50%" stopColor="#38B6E8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#7BD2F4" stopOpacity="0.12" />
        </linearGradient>
        <pattern
          id="logo-bg-grid"
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 64 0 L 0 0 0 64"
            fill="none"
            stroke="#2D3A49"
            strokeOpacity="0.045"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      {/* Subtle architectural grid */}
      <rect width="1440" height="720" fill="url(#logo-bg-grid)" />

      {/* Sweeping woven ribbons directly echoing the Fusion Infotech intertwined logo */}
      <path
        d="M -60 560 C 180 420, 320 660, 560 470 C 780 295, 960 520, 1180 310 C 1300 195, 1390 220, 1500 120"
        stroke="url(#ribbon-slate)"
        strokeWidth="44"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M -40 420 C 200 590, 420 260, 680 390 C 920 510, 1080 150, 1340 280 C 1410 315, 1460 280, 1520 240"
        stroke="url(#ribbon-blue)"
        strokeWidth="36"
        strokeLinecap="round"
        fill="none"
      />

      {/* Crisp geometric intertwined ribbon outline accent on the right */}
      <g opacity="0.22" transform="translate(1060, 60)">
        <path
          d="M 160 10 C 225 10, 225 90, 285 110 C 345 130, 320 215, 290 265 C 260 315, 225 360, 160 330 C 95 300, 65 355, 25 280 C -15 205, 55 155, 45 95 C 35 35, 95 10, 160 10 Z"
          stroke="#2D3A49"
          strokeWidth="12"
          fill="none"
        />
        <path
          d="M 190 25 C 260 45, 210 130, 275 165 C 340 200, 295 290, 220 295 C 145 300, 115 355, 65 295 C 15 235, 25 155, 85 110 C 145 65, 120 5, 190 25 Z"
          stroke="#249FD4"
          strokeWidth="10"
          fill="none"
        />
      </g>

      {/* Delicate node accents */}
      <circle cx="560" cy="470" r="5" fill="#249FD4" fillOpacity="0.45" />
      <circle cx="680" cy="390" r="6" fill="#2D3A49" fillOpacity="0.3" />
      <circle cx="1180" cy="310" r="5" fill="#249FD4" fillOpacity="0.45" />
    </svg>
  );
}
