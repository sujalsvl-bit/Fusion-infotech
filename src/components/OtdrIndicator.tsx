"use client";

import { useEffect, useState } from "react";
import { otdrSections } from "@/content/site-content";

/**
 * Thin side indicator styled like an OTDR trace with one marker per section.
 */
export function OtdrIndicator() {
  const [activeId, setActiveId] = useState<string>(otdrSections[0].id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const elements = otdrSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      setProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <aside
      className="fixed right-3 top-1/2 z-30 hidden xl:flex -translate-y-1/2 flex-col items-end pointer-events-none"
      aria-label="Section progress indicator"
    >
      <div className="pointer-events-auto relative flex flex-col items-end gap-3 rounded-sm border border-navy-border/80 bg-navy/85 px-2.5 py-3 backdrop-blur-md">
        <div className="font-mono text-[8px] uppercase tracking-[0.18em] text-cyan-fiber/80">
          OTDR
        </div>

        <div className="relative flex flex-col items-end gap-3.5 pr-3">
          {/* Vertical trace baseline */}
          <span
            className="absolute right-[3px] top-1 bottom-1 w-px bg-white/15"
            aria-hidden="true"
          />
          {/* Active filled trace */}
          <span
            className="absolute right-[3px] top-1 w-px bg-cyan-fiber transition-all duration-150"
            style={{ height: `calc((100% - 8px) * ${progress})` }}
            aria-hidden="true"
          />

          {otdrSections.map((section) => {
            const active = activeId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="group relative flex items-center gap-2 text-right focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-fiber"
                aria-label={`Jump to ${section.label}`}
                aria-current={active ? "true" : undefined}
              >
                <span
                  className={`font-mono text-[9px] tracking-[0.08em] uppercase transition-all duration-150 ${
                    active
                      ? "text-cyan-fiber opacity-100 translate-x-0"
                      : "text-ink-dim opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                  }`}
                >
                  {section.code} {section.label}
                </span>
                <span
                  className={`relative -mr-3 h-[7px] w-[7px] rounded-full border transition-all ${
                    active
                      ? "border-cyan-fiber bg-cyan-fiber shadow-[0_0_8px_#38B6E8] scale-125"
                      : "border-cyan-fiber/45 bg-navy group-hover:border-cyan-fiber"
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
