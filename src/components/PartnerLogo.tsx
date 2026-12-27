import type { SVGProps } from "react";

export type PartnerLogoId =
  | "jio"
  | "airtel"
  | "vi"
  | "tata-comm"
  | "tata-play"
  | "nokia"
  | "cisco"
  | "smc";

interface PartnerLogoProps {
  id: PartnerLogoId;
  name: string;
  className?: string;
}

/**
 * Clean, self-contained vector brand marks for Fusion Infotech's working partners.
 * Rendered on a white pad so every brand's authentic colors remain clear on both
 * metallic black and off-white backgrounds, and work offline in static exports.
 * Replace any mark below with official approved brand SVG/PNG files in /public/logos/
 * whenever available.
 */
function MarkSvg(props: SVGProps<SVGSVGElement> & { id: PartnerLogoId }) {
  const { id, ...rest } = props;

  switch (id) {
    case "jio":
      return (
        <svg viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
          <circle cx="90" cy="32" r="26" fill="#0F3CC9" />
          <text
            x="90"
            y="41"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="26"
            fontWeight="800"
            letterSpacing="-0.5"
          >
            Jio
          </text>
        </svg>
      );

    case "airtel":
      return (
        <svg viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
          {/* Stylized red wave 'a' emblem */}
          <path
            d="M36 42C29 42 25 37 26.5 31C28 24.5 34.5 19.5 42.5 19.5C50 19.5 54 24.5 53 31.5C52 38.5 46.5 43.5 40.5 43.5C36.5 43.5 35.5 40 37.5 35.5C39 32 42.5 29.5 45.5 30.5C47.5 31.2 47.2 34 45.2 36"
            stroke="#E40000"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="66"
            y="40"
            fill="#E40000"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="28"
            fontWeight="700"
            letterSpacing="-0.8"
          >
            airtel
          </text>
        </svg>
      );

    case "vi":
      return (
        <svg viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
          {/* Vodafone Idea (Vi) signature red 'V' + 'i' with yellow dot */}
          <path
            d="M52 14L68 48L84 14"
            stroke="#EE2737"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="97" y="24" width="9" height="26" rx="4.5" fill="#EE2737" />
          <circle cx="101.5" cy="14" r="5.5" fill="#FFCC00" />
          <text
            x="120"
            y="31"
            fill="#141619"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="0.6"
          >
            vodafone
          </text>
          <text
            x="120"
            y="43"
            fill="#141619"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="0.6"
          >
            idea
          </text>
        </svg>
      );

    case "tata-comm":
      return (
        <svg viewBox="0 0 190 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
          {/* Blue arc 'T' emblem + wordmark */}
          <path
            d="M28 24C34 14 54 14 60 24M44 19V42"
            stroke="#1C6AB3"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <text
            x="72"
            y="31"
            fill="#1C6AB3"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="2.2"
          >
            TATA
          </text>
          <text
            x="72"
            y="44"
            fill="#353A42"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="9"
            fontWeight="700"
            letterSpacing="1.2"
          >
            COMMUNICATIONS
          </text>
        </svg>
      );

    case "tata-play":
      return (
        <svg viewBox="0 0 190 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
          <rect x="20" y="13" width="150" height="38" rx="6" fill="#0B1F5B" />
          <path d="M40 24L54 32L40 40V24Z" fill="#E3007E" />
          <text
            x="64"
            y="30"
            fill="#FFFFFF"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="11"
            fontWeight="700"
            letterSpacing="2.2"
          >
            TATA
          </text>
          <text
            x="64"
            y="43"
            fill="#FF4DA6"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="14"
            fontWeight="800"
            letterSpacing="1.6"
          >
            PLAY
          </text>
          <text
            x="114"
            y="43"
            fill="#C9D4EE"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="7.5"
            fontWeight="600"
            letterSpacing="0.4"
          >
            (Tata Sky)
          </text>
        </svg>
      );

    case "nokia":
      return (
        <svg viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
          <text
            x="90"
            y="41"
            textAnchor="middle"
            fill="#124191"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="28"
            fontWeight="800"
            letterSpacing="5.5"
          >
            NOKIA
          </text>
        </svg>
      );

    case "cisco":
      return (
        <svg viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
          {/* Cisco bridge bars */}
          <g fill="#049FD9">
            <rect x="42" y="21" width="4" height="10" rx="2" />
            <rect x="52" y="15" width="4" height="16" rx="2" />
            <rect x="62" y="9" width="4" height="22" rx="2" />
            <rect x="72" y="15" width="4" height="16" rx="2" />
            <rect x="82" y="21" width="4" height="10" rx="2" />
            <rect x="92" y="15" width="4" height="16" rx="2" />
            <rect x="102" y="9" width="4" height="22" rx="2" />
            <rect x="112" y="15" width="4" height="16" rx="2" />
            <rect x="122" y="21" width="4" height="10" rx="2" />
          </g>
          <text
            x="84"
            y="50"
            textAnchor="middle"
            fill="#0D274D"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="16"
            fontWeight="800"
            letterSpacing="4"
          >
            CISCO
          </text>
        </svg>
      );

    case "smc":
      return (
        <svg viewBox="0 0 190 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
          {/* Surat Municipal Corporation geometric civic emblem */}
          <circle cx="42" cy="32" r="20" fill="#173A6B" stroke="#D99A2B" strokeWidth="2.5" />
          <path
            d="M32 39V28L42 20L52 28V39H32Z"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M38 39V32H46V39" stroke="#F5B841" strokeWidth="1.8" />
          <line x1="29" y1="42" x2="55" y2="42" stroke="#D99A2B" strokeWidth="1.5" />
          <text
            x="72"
            y="30"
            fill="#173A6B"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="18"
            fontWeight="800"
            letterSpacing="1.8"
          >
            SMC
          </text>
          <text
            x="72"
            y="43"
            fill="#4C515A"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="7.8"
            fontWeight="700"
            letterSpacing="0.5"
          >
            SURAT MUNICIPAL CORP.
          </text>
        </svg>
      );
  }
}

export function PartnerLogo({ id, name, className = "" }: PartnerLogoProps) {
  return (
    <div
      className={`flex h-16 w-full items-center justify-center rounded-sm border border-surface-line bg-white px-3 py-2 ${className}`}
      role="img"
      aria-label={`${name} logo`}
    >
      <MarkSvg id={id} className="h-11 w-full max-w-[175px]" aria-hidden="true" />
    </div>
  );
}
