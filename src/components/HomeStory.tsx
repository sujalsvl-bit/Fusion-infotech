import fusionLogo from "@/assets/fusion-logo.jpg";
import { company, clients } from "@/content/site-content";
import { HeroCityGridSvg } from "./svg/HeroCityGridSvg";
import { PartnerLogo } from "./PartnerLogo";

/**
 * Clean, minimal landing page as requested:
 * - Fusion Infotech logo, name & tagline with a logo-inspired woven-ribbon background
 * - Working partners' logos & names
 * All other company details live in the Footer and dedicated inner pages.
 */
export function HomeStory() {
  return (
    <div className="relative w-full min-w-0 overflow-x-clip">
      {/* HERO: Logo, Name & Tagline ONLY on clean logo-matched background */}
      <section className="relative overflow-hidden bg-logo-canvas border-b border-surface-line">
        <div className="pointer-events-none absolute inset-0 z-0">
          <HeroCityGridSvg />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-40 w-48 sm:h-52 sm:w-64 items-center justify-center rounded-2xl bg-white p-4 shadow-soft border border-surface-line/80">
              <img
                src={fusionLogo.src}
                alt={`${company.name} logo`}
                width={fusionLogo.width}
                height={fusionLogo.height}
                className="h-full w-full object-contain"
              />
            </div>

            <h1 className="mt-8 font-sans text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[0.18em] sm:tracking-[0.22em] text-[#2D3A49] leading-tight">
              FUS<span className="font-bold text-[#249FD4]">I</span>ON{" "}
              <span className="font-bold text-[#249FD4]">I</span>NFOTECH
            </h1>
            <div
              className="mt-3 h-[3px] w-56 sm:w-80 rounded-full bg-[#2D3A49]"
              aria-hidden="true"
            />

            <p className="mt-6 max-w-2xl font-sans text-base sm:text-2xl font-medium leading-relaxed text-[#4F6073]">
              {company.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* WORKING PARTNERS: Logos & Names ONLY */}
      <section
        aria-labelledby="working-partners-heading"
        className="bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#187FB0]">
              OUR WORKING PARTNERS
            </p>
            <h2
              id="working-partners-heading"
              className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#2D3A49]"
            >
              Trusted Working Partners
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {clients.list.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center rounded-lg border border-surface-line bg-surface-light p-5 text-center transition-all hover:border-[#249FD4]/60 hover:bg-white hover:shadow-soft"
              >
                <PartnerLogo id={partner.logoId} name={partner.name} />
                <h3 className="mt-4 font-display text-sm sm:text-base font-semibold text-[#2D3A49] leading-snug">
                  {partner.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
