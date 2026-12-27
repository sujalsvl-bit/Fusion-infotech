interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  meta?: string;
}

export function PageHero({ eyebrow, title, subtitle, meta }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-blueprint-dark border-b-2 border-[#249FD4]/60 py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl min-w-0">
          <div className="inline-flex max-w-full items-center gap-2 rounded-sm border border-[#47BBE5]/40 bg-[#25313F]/90 px-3 py-1">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#47BBE5]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#7BD2F4] break-words">
              {eyebrow}
            </span>
          </div>
          <h1 className="mt-4 sm:mt-5 font-display text-[1.85rem] font-bold leading-tight tracking-tight text-white sm:text-5xl break-words">
            {title}
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-ink-dim lg:text-lg break-words">
            {subtitle}
          </p>
          {meta && (
            <p className="mt-4 sm:mt-5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[#7BD2F4] break-words">
              {meta}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
