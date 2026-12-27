import Link from "next/link";
import fusionLogo from "@/assets/fusion-logo.jpg";
import { company } from "@/content/site-content";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Displays the official Fusion Infotech emblem statically bundled by Next.js
 * beside the signature lockup ("FUS" + blue "I" + "ON " + blue "I" + "NFOTECH")
 * with a clean solid underline and NO GSTIN.
 */
export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const wordmarkColor = variant === "light" ? "text-white" : "text-[#2D3A49]";
  const ruleColor = variant === "light" ? "bg-white/60" : "bg-[#2D3A49]";
  const accentBlue = variant === "light" ? "text-[#47BBE5]" : "text-[#249FD4]";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 sm:gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#249FD4] rounded-sm ${className}`}
      aria-label={`${company.name} — Home`}
    >
      <span
        className={`flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center overflow-hidden rounded-md ${
          variant === "light" ? "bg-white p-1 shadow-sm" : "bg-white"
        }`}
      >
        <img
          src={fusionLogo.src}
          alt={`${company.name} logo`}
          width={fusionLogo.width}
          height={fusionLogo.height}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-sans text-[15px] sm:text-[19px] font-medium tracking-[0.2em] whitespace-nowrap ${wordmarkColor}`}
        >
          FUS<span className={`font-bold ${accentBlue}`}>I</span>ON{" "}
          <span className={`font-bold ${accentBlue}`}>I</span>NFOTECH
        </span>
        <span
          className={`mt-1.5 h-[2px] w-full ${ruleColor}`}
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
