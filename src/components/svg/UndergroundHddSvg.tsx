import { undergroundDiagram } from "@/content/site-content";

export function UndergroundHddSvg() {
  const { labels } = undergroundDiagram;

  return (
    <div className="blueprint-frame w-full max-w-full min-w-0 rounded-sm border border-navy-border bg-navy-deep/90 p-2.5 sm:p-5 overflow-hidden">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-navy-border/80 pb-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-fiber">
          FIG 01.A // {undergroundDiagram.eyebrow}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-dim">
          SCALE: SCHEMATIC // NTS
        </span>
      </div>

      <svg
        viewBox="0 0 980 410"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Cross-section illustration of HDD trenchless drilling under a road surface into HDPE ducts, OFC cable, warning tape, and an underground joint chamber with IP68 joint closure."
      >
        <defs>
          <pattern
            id="soil-hatch"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="16"
              stroke="#38B6E8"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="sky-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2D3A49" />
            <stop offset="100%" stopColor="#25313F" />
          </linearGradient>
          <linearGradient id="earth-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#25313F" />
            <stop offset="100%" stopColor="#1D2733" />
          </linearGradient>
          <filter id="hdd-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Above-ground atmosphere */}
        <rect x="0" y="0" width="980" height="142" fill="url(#sky-bg)" />

        {/* Underground strata */}
        <rect x="0" y="142" width="980" height="268" fill="url(#earth-bg)" />
        <rect x="0" y="142" width="980" height="268" fill="url(#soil-hatch)" />

        {/* Depth ruler markers */}
        <g
          stroke="#425569"
          strokeWidth="1"
          fill="#C7D3DF"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="9"
        >
          <line x1="20" y1="142" x2="20" y2="375" />
          <line x1="16" y1="142" x2="24" y2="142" />
          <text x="28" y="156">GL 0.0</text>
          <line x1="16" y1="215" x2="24" y2="215" />
          <line x1="16" y1="295" x2="24" y2="295" />
          <line x1="16" y1="365" x2="24" y2="365" />
        </g>

        {/* Road surface structure (center crossing) */}
        <rect x="278" y="126" width="380" height="16" fill="#344456" stroke="#38B6E8" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="292" y1="134" x2="644" y2="134" stroke="#F3F6F9" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="16 14" />
        {/* Road curb shoulders */}
        <rect x="266" y="130" width="12" height="18" fill="#425569" />
        <rect x="658" y="130" width="12" height="18" fill="#425569" />
        {/* Ground line */}
        <line x1="0" y1="142" x2="266" y2="142" stroke="#38B6E8" strokeOpacity="0.5" strokeWidth="1.5" />
        <line x1="670" y1="142" x2="980" y2="142" stroke="#38B6E8" strokeOpacity="0.5" strokeWidth="1.5" />

        {/* Utility crossing indicators beneath road */}
        <g stroke="#C7D3DF" strokeOpacity="0.45" strokeWidth="1.2">
          <circle cx="430" cy="208" r="14" fill="#25313F" />
          <circle cx="430" cy="208" r="9" strokeDasharray="3 2" />
          <circle cx="515" cy="204" r="10" fill="#25313F" />
          <circle cx="578" cy="212" r="12" fill="#25313F" />
        </g>
        <text
          x="498"
          y="186"
          textAnchor="middle"
          fill="#C7D3DF"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="9"
          letterSpacing="0.08em"
        >
          EXISTING UTILITIES
        </text>

        {/* Subsurface strata separators */}
        <path d="M 0 232 Q 250 226 520 234 T 980 228" stroke="#425569" strokeWidth="1" strokeDasharray="5 5" />
        <path d="M 0 338 Q 300 346 610 336 T 980 342" stroke="#425569" strokeWidth="1" strokeDasharray="5 5" />

        {/* Entry pit (left) */}
        <rect x="206" y="142" width="44" height="58" fill="#2D3A49" stroke="#38B6E8" strokeOpacity="0.35" strokeDasharray="3 3" />

        {/* HDD Drilling Rig (left side on ground) */}
        <g transform="translate(64, 72)">
          {/* Crawler tracks */}
          <rect x="0" y="54" width="112" height="16" rx="7" fill="#344456" stroke="#38B6E8" strokeOpacity="0.65" strokeWidth="1.25" />
          <circle cx="14" cy="62" r="4" fill="#2D3A49" stroke="#38B6E8" strokeOpacity="0.7" />
          <circle cx="42" cy="62" r="4" fill="#2D3A49" stroke="#38B6E8" strokeOpacity="0.7" />
          <circle cx="70" cy="62" r="4" fill="#2D3A49" stroke="#38B6E8" strokeOpacity="0.7" />
          <circle cx="98" cy="62" r="4" fill="#2D3A49" stroke="#38B6E8" strokeOpacity="0.7" />
          {/* Rig body */}
          <rect x="10" y="26" width="66" height="28" rx="2" fill="#25313F" stroke="#38B6E8" strokeOpacity="0.8" strokeWidth="1.3" />
          <rect x="18" y="34" width="22" height="12" fill="#2D3A49" stroke="#249FD4" strokeOpacity="0.8" strokeWidth="1" />
          {/* Inclined drill rack / carriage */}
          <path d="M 76 28 L 154 70 L 146 82 L 68 40 Z" fill="#344456" stroke="#38B6E8" strokeWidth="1.4" />
          {/* Drill head collar */}
          <line x1="120" y1="54" x2="178" y2="96" stroke="#249FD4" strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* Warning tape indicator line (open trench zone on right of road) */}
        <line
          x1="676"
          y1="196"
          x2="778"
          y2="196"
          stroke="#249FD4"
          strokeWidth="4"
          strokeDasharray="10 6"
        />
        <line x1="676" y1="196" x2="778" y2="196" stroke="#2D3A49" strokeWidth="1.5" strokeDasharray="4 12" />

        {/* HDPE Duct (outer casing along bore path) */}
        <path
          id="hdd-duct-path"
          d="M 228 170 C 272 222, 294 294, 378 294 L 592 294 C 668 294, 686 244, 778 244"
          stroke="#425569"
          strokeWidth="18"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 228 170 C 272 222, 294 294, 378 294 L 592 294 C 668 294, 686 244, 778 244"
          stroke="#38B6E8"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          fill="none"
        />

        {/* Glowing Optical Fiber Cable (animated via GSAP + CSS fallback) */}
        <g filter="url(#hdd-glow)">
          <path
            className="hdd-fiber-path"
            d="M 228 170 C 272 222, 294 294, 378 294 L 592 294 C 668 294, 686 244, 778 244 L 844 244 L 844 142"
            stroke="#38B6E8"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 228 170 C 272 222, 294 294, 378 294 L 592 294 C 668 294, 686 244, 778 244 L 844 244"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeDasharray="28 160"
            strokeLinecap="round"
            fill="none"
            className="animate-fiber-travel"
          />
        </g>

        {/* Joint Chamber / Manhole (right side) */}
        <g>
          {/* Chamber walls */}
          <rect
            x="778"
            y="142"
            width="132"
            height="148"
            fill="#25313F"
            stroke="#38B6E8"
            strokeOpacity="0.7"
            strokeWidth="1.8"
          />
          {/* Inner chamber cavity */}
          <rect x="789" y="156" width="110" height="122" fill="#1D2733" stroke="#425569" strokeWidth="1" />
          {/* Top cover slab */}
          <rect x="768" y="132" width="152" height="12" rx="1" fill="#344456" stroke="#38B6E8" strokeOpacity="0.65" strokeWidth="1.2" />
          {/* Fiber coil inside chamber */}
          <circle cx="844" cy="244" r="24" stroke="#38B6E8" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 4" />
          {/* IP68 Joint Closure */}
          <rect x="822" y="232" width="44" height="24" rx="5" fill="#344456" stroke="#249FD4" strokeWidth="1.8" />
          <line x1="831" y1="232" x2="831" y2="256" stroke="#249FD4" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="857" y1="232" x2="857" y2="256" stroke="#249FD4" strokeWidth="1" strokeOpacity="0.7" />
          <circle cx="844" cy="244" r="3" fill="#38B6E8" />
          {/* Exiting vertical fiber rising to surface */}
          <line x1="844" y1="232" x2="844" y2="118" stroke="#38B6E8" strokeWidth="2.4" filter="url(#hdd-glow)" />
          <circle cx="844" cy="118" r="4" fill="#38B6E8" />
        </g>

        {/* Callout leader lines & technical labels */}
        <g
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="11"
          fontWeight="600"
          letterSpacing="0.06em"
        >
          {/* HDD RIG */}
          <line x1="115" y1="78" x2="115" y2="48" stroke="#249FD4" strokeWidth="1" />
          <circle cx="115" cy="78" r="2.5" fill="#249FD4" />
          <text x="115" y="40" textAnchor="middle" fill="#249FD4">{labels.rig}</text>

          {/* ROAD SURFACE */}
          <line x1="468" y1="126" x2="468" y2="82" stroke="#F3F6F9" strokeOpacity="0.75" strokeWidth="1" />
          <circle cx="468" cy="126" r="2.5" fill="#F3F6F9" />
          <text x="468" y="72" textAnchor="middle" fill="#F3F6F9">{labels.road}</text>

          {/* WARNING TAPE */}
          <line x1="726" y1="194" x2="726" y2="108" stroke="#249FD4" strokeWidth="1" />
          <circle cx="726" cy="194" r="2.5" fill="#249FD4" />
          <text x="726" y="99" textAnchor="middle" fill="#249FD4">{labels.warningTape}</text>

          {/* JOINT CHAMBER */}
          <line x1="876" y1="132" x2="876" y2="70" stroke="#38B6E8" strokeWidth="1" />
          <circle cx="876" cy="132" r="2.5" fill="#38B6E8" />
          <text x="876" y="60" textAnchor="middle" fill="#38B6E8">{labels.chamber}</text>

          {/* HDPE DUCT */}
          <line x1="395" y1="303" x2="352" y2="352" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="395" cy="303" r="2.5" fill="#FFFFFF" />
          <text x="342" y="366" textAnchor="middle" fill="#FFFFFF">{labels.duct}</text>

          {/* OFC CABLE */}
          <line x1="510" y1="294" x2="510" y2="352" stroke="#38B6E8" strokeWidth="1" />
          <circle cx="510" cy="294" r="2.5" fill="#38B6E8" />
          <text x="510" y="366" textAnchor="middle" fill="#38B6E8">{labels.ofc}</text>

          {/* TRENCHLESS BORE PATH */}
          <line x1="636" y1="286" x2="668" y2="352" stroke="#C7D3DF" strokeWidth="1" />
          <circle cx="636" cy="286" r="2.5" fill="#C7D3DF" />
          <text x="668" y="366" textAnchor="middle" fill="#F3F6F9">{labels.borePath}</text>

          {/* IP68 JOINT CLOSURE */}
          <line x1="844" y1="258" x2="844" y2="338" stroke="#249FD4" strokeWidth="1" />
          <circle cx="844" cy="258" r="2.5" fill="#249FD4" />
          <text x="844" y="352" textAnchor="middle" fill="#249FD4">{labels.closure}</text>
        </g>
      </svg>

      {/* Readable label key on small phones */}
      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-navy-border/80 pt-3 sm:hidden font-mono text-[10px] tracking-[0.06em]">
        <div className="text-amber-signal">• {labels.rig}</div>
        <div className="text-ink-light">• {labels.road}</div>
        <div className="text-amber-signal">• {labels.warningTape}</div>
        <div className="text-cyan-fiber">• {labels.chamber}</div>
        <div className="text-cyan-glow">• {labels.duct}</div>
        <div className="text-cyan-fiber">• {labels.ofc}</div>
        <div className="text-ink-light">• {labels.borePath}</div>
        <div className="text-amber-signal">• {labels.closure}</div>
      </div>
    </div>
  );
}
