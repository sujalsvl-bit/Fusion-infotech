import fusionLogo from "@/assets/fusion-logo.jpg";
import { about, company, clients } from "@/content/site-content";
import { HeroCityGridSvg } from "./svg/HeroCityGridSvg";
import { PartnerLogo } from "./PartnerLogo";

/**
 * Clean, single-flow landing page:
 * 1. Fusion Infotech logo, name & tagline
 * 2. Very short, complete About Us intro (key strengths)
 * 3. Trusted Working Partners (logos + names)
 * All other details live in the Footer and dedicated tabs.
 */
export function HomeStory() {
  return (
    <div className="relative w-full min-w-0 overflow-x-clip">
      {/* HERO: Logo, Name & Tagline */}
      <section className="relative overflow-hidden bg-logo-canvas border-b border-surface-line">
        <div className="pointer-events-none absolute inset-0 z-0">
          <HeroCityGridSvg />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-28 w-36 sm:h-36 sm:w-44 items-center justify-center rounded-2xl bg-white p-3 shadow-soft border border-surface-line/80">
              <img
                src={fusionLogo.src}
                alt={`${company.name} logo`}
                width={fusionLogo.width}
                height={fusionLogo.height}
                className="h-full w-full object-contain"
              />
            </div>

            <h1 className="mt-5 font-sans text-3xl sm:text-5xl font-medium tracking-[0.18em] sm:tracking-[0.22em] text-[#2D3A49] leading-tight">
              FUS<span className="font-bold text-[#249FD4]">I</span>ON{" "}
              <span className="font-bold text-[#249FD4]">I</span>NFOTECH
            </h1>
            <div
              className="mt-2.5 h-[3px] w-48 sm:w-72 rounded-full bg-[#2D3A49]"
              aria-hidden="true"
            />

            <p className="mt-4 max-w-2xl font-sans text-base sm:text-xl font-medium leading-relaxed text-[#4F6073]">
              {company.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* SHORT ABOUT US (compact, complete intro right inside Home) */}
      <section
        id="about"
        aria-labelledby="about-home-heading"
        className="bg-surface-light border-b border-surface-line py-8 sm:py-10"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#187FB0]">
            ABOUT US
          </p>
          <h2
            id="about-home-heading"
            className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#2D3A49]"
          >
            {about.subtitle}
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[#4F6073]">
            Fusion Infotech is a professionally managed infrastructure
            engineering and technology services company headquartered in Surat,
            Gujarat—specializing in Telecom, Electrical, Communication, and
            Smart Urban Infrastructure from Survey &amp; Design and ROW Liaisoning
            to I&amp;C, 24/7 O&amp;M, and Turnkey Project Execution.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3 text-left">
            {about.valueProposition.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-md border border-surface-line bg-white px-4 py-3"
              >
                <div className="font-mono text-[10px] font-semibold text-[#187FB0]">
                  0{idx + 1}
                </div>
                <div className="mt-0.5 font-display text-sm font-bold text-[#2D3A49]">
                  {item.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKING PARTNERS: Logos & Names */}
      <section
        aria-labelledby="working-partners-heading"
        className="bg-white py-10 sm:py-14"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#187FB0]">
              OUR WORKING PARTNERS
            </p>
            <h2
              id="working-partners-heading"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#2D3A49]"
            >
              Trusted Working Partners
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {clients.list.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center rounded-lg border border-surface-line bg-surface-light p-4 sm:p-5 text-center transition-all hover:border-[#249FD4]/60 hover:bg-white hover:shadow-soft"
              >
                <PartnerLogo id={partner.logoId} name={partner.name} />
                <h3 className="mt-3.5 font-display text-sm sm:text-base font-semibold text-[#2D3A49] leading-snug">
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
