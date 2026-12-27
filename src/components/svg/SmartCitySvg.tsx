"use client";

import { useEffect, useState } from "react";
import { smartCitySection } from "@/content/site-content";

type SignalColor = "red" | "amber" | "green";

export function SmartCitySvg() {
  const [phase, setPhase] = useState<SignalColor>("green");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const sequence: { color: SignalColor; ms: number }[] = [
      { color: "green", ms: 2800 },
      { color: "amber", ms: 1200 },
      { color: "red", ms: 2400 },
    ];

    let idx = 0;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      setPhase(sequence[idx].color);
      const delay = sequence[idx].ms;
      idx = (idx + 1) % sequence.length;
      timer = setTimeout(tick, delay);
    };

    tick();
    return () => clearTimeout(timer);
  }, []);

  const marqueeText = smartCitySection.ledBoardItems;

  return (
    <div className="w-full max-w-full min-w-0 rounded-sm border border-navy-border bg-blueprint-panel p-4 sm:p-8 text-white blueprint-frame overflow-hidden">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-navy-border pb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-fiber">
          FIG 05.A // {smartCitySection.eyebrow}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-dim">
          STATUS:{" "}
          <span className="text-cyan-fiber">
            {phase === "green"
              ? "FLOW GREEN"
              : phase === "amber"
              ? "CAUTION AMBER"
              : "HOLD RED"}
          </span>
        </span>
      </div>

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
        {/* Traffic Signal SVG */}
        <div className="min-w-0 lg:col-span-4 flex flex-col items-center">
          <svg
            viewBox="0 0 220 290"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-44 sm:w-48 h-auto"
            role="img"
            aria-label={`Smart urban LED traffic signal currently showing ${phase}`}
          >
            <defs>
              <filter id="sig-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Fiber conduit feeding signal pole */}
            <path
              d="M 110 290 L 110 250"
              stroke="#38B6E8"
              strokeWidth="3"
              strokeDasharray="6 4"
              className="animate-fiber-dash"
            />
            {/* Signal pole & base */}
            <rect x="92" y="250" width="36" height="10" rx="2" fill="#425569" stroke="#38B6E8" strokeOpacity="0.45" />
            <rect x="102" y="192" width="16" height="58" fill="#344456" stroke="#425569" strokeWidth="1.2" />

            {/* Housing */}
            <rect
              x="64"
              y="18"
              width="92"
              height="182"
              rx="14"
              fill="#2D3A49"
              stroke="#38B6E8"
              strokeOpacity="0.45"
              strokeWidth="1.6"
            />
            <rect x="72" y="26" width="76" height="166" rx="10" fill="#25313F" />

            {/* Visor brackets */}
            <path d="M 80 56 A 30 30 0 0 1 140 56" stroke="#425569" strokeWidth="4" />
            <path d="M 80 109 A 30 30 0 0 1 140 109" stroke="#425569" strokeWidth="4" />
            <path d="M 80 162 A 30 30 0 0 1 140 162" stroke="#425569" strokeWidth="4" />

            {/* Red aspect */}
            <circle
              cx="110"
              cy="60"
              r="20"
              fill={phase === "red" ? "#EF4444" : "#2D1418"}
              filter={phase === "red" ? "url(#sig-glow)" : undefined}
              className="transition-colors duration-300"
            />
            <circle cx="110" cy="60" r="13" fill={phase === "red" ? "#FCA5A5" : "#3B1B1E"} fillOpacity={phase === "red" ? "0.45" : "0.5"} />

            {/* Amber aspect */}
            <circle
              cx="110"
              cy="113"
              r="20"
              fill={phase === "amber" ? "#249FD4" : "#2C2210"}
              filter={phase === "amber" ? "url(#sig-glow)" : undefined}
              className="transition-colors duration-300"
            />
            <circle cx="110" cy="113" r="13" fill={phase === "amber" ? "#FDE68A" : "#3D2F14"} fillOpacity={phase === "amber" ? "0.45" : "0.5"} />

            {/* Green aspect */}
            <circle
              cx="110"
              cy="166"
              r="20"
              fill={phase === "green" ? "#22C55E" : "#10281B"}
              filter={phase === "green" ? "url(#sig-glow)" : undefined}
              className="transition-colors duration-300"
            />
            <circle cx="110" cy="166" r="13" fill={phase === "green" ? "#86EFAC" : "#153624"} fillOpacity={phase === "green" ? "0.45" : "0.5"} />

            {/* Side controller box */}
            <rect x="156" y="130" width="22" height="44" rx="2" fill="#344456" stroke="#38B6E8" strokeOpacity="0.4" />
            <circle cx="167" cy="142" r="2.5" fill="#38B6E8" className="animate-node-pulse" />
            <line x1="162" y1="152" x2="172" y2="152" stroke="#425569" strokeWidth="1.5" />
            <line x1="162" y1="159" x2="172" y2="159" stroke="#425569" strokeWidth="1.5" />
          </svg>
          <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-dim">
            {smartCitySection.signalLabel}
          </span>
        </div>

        {/* Digital LED Passenger Information System (PIS) Board */}
        <div className="min-w-0 w-full lg:col-span-8 space-y-4">
          <div className="w-full max-w-full overflow-hidden rounded-sm border-2 border-[#425569] bg-[#1D2733] p-3 sm:p-4 shadow-inner">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber-signal">
                {smartCitySection.ledBoardLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-cyan-fiber">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-fiber animate-node-pulse" />
                LIVE FEED
              </span>
            </div>

            {/* Dot-matrix LED display strip */}
            <div
              className="relative w-full max-w-full overflow-hidden rounded-sm border border-amber-signal/30 bg-[#1D2733] py-4 sm:py-5"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(36, 159, 212, 0.14) 1px, transparent 1px)",
                backgroundSize: "6px 6px",
              }}
              aria-label="Scrolling LED board displaying Fusion Infotech services"
            >
              <div className="animate-pis-marquee items-center gap-6 sm:gap-10 px-3 sm:px-4">
                {[...marqueeText, ...marqueeText].map((item, idx) => (
                  <span
                    key={`${item}-${idx}`}
                    className="inline-flex items-center gap-6 sm:gap-10 shrink-0 font-mono text-base sm:text-2xl font-semibold tracking-[0.1em] sm:tracking-[0.12em] text-amber-signal"
                    style={{ textShadow: "0 0 12px rgba(36, 159, 212, 0.65)" }}
                  >
                    <span>{item}</span>
                    <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-cyan-fiber shadow-[0_0_8px_#38B6E8]" />
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-ink-dim">
              <span>CONTROLLER: SYNC // CENTRAL COMMAND</span>
              <span>DISPLAY: HIGH-BRIGHTNESS LED</span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-sm border border-navy-border bg-navy-deep/75 p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-fiber">
                PIS
              </div>
              <p className="mt-1.5 text-sm text-ink-dim">
                Mounting, power/data cabling, and controller integration of indoor and outdoor high-brightness LED display boards across transit hubs, bus terminals, and railway concourses.
              </p>
            </div>
            <div className="rounded-sm border border-navy-border bg-navy-deep/75 p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-fiber">
                TRAFFIC SIGNALS
              </div>
              <p className="mt-1.5 text-sm text-ink-dim">
                Integration with central traffic command centers, loop/sensor calibration, and rigorous field testing for smooth urban traffic flow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
