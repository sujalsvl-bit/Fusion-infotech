import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { UndergroundHddSvg } from "@/components/svg/UndergroundHddSvg";
import { SmartCitySvg } from "@/components/svg/SmartCitySvg";
import {
  company,
  methodology,
  navigation,
  seoMeta,
  serviceDetails,
  servicesOverview,
} from "@/content/site-content";

export const metadata: Metadata = {
  title: seoMeta.services.title,
  description: seoMeta.services.description,
  openGraph: {
    title: seoMeta.services.title,
    description: seoMeta.services.description,
  },
};

export default function ServicesPage() {
  const { telecom, ftth, ofc, om, electrical, smartMobility } = serviceDetails;

  return (
    <div>
      <PageHero
        eyebrow="TECHNOLOGIES & ENGINEERING SERVICES"
        title="Technologies & Services We Deliver"
        subtitle="End-to-end capabilities across Active & Passive Telecom (CIENA DWDM, Nokia OLT, Cisco routing/switching), FTTH/ONT, OFC & HDD trenchless works, ROW liaisoning, 24/7 Fiber O&M, Electrical & Telecom Power, and Smart Mobility (Traffic Signals & LED PIS)."
        meta={company.verticalsBanner}
      />

      {/* Quick anchor jump bar */}
      <div className="sticky top-[120px] lg:top-[79px] z-30 w-full max-w-full border-b border-surface-line bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl gap-2 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8">
          {servicesOverview.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-surface-line bg-surface-light px-3 py-1.5 font-mono text-[11px] font-medium text-ink-dark transition-colors hover:border-cyan-dim hover:text-cyan-dim"
            >
              <span className="text-cyan-dim">{s.code}</span>
              <span>{s.shortTitle}</span>
            </a>
          ))}
        </div>
      </div>

      {/* 01. Telecom Infrastructure Solutions (Light) */}
      <section
        id={telecom.id}
        className="scroll-mt-32 bg-white text-ink-dark border-b border-surface-line py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-dim">
              {telecom.code} // ACTIVE &amp; PASSIVE
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              {telecom.title}
            </h2>
            <p className="mt-2 text-base font-medium text-ink-muted">
              {telecom.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {telecom.intro}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-sm border border-navy-border bg-navy p-6 sm:p-8 text-white">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-fiber">
                {telecom.activeTitle}
              </h3>
              <ul className="mt-5 space-y-3">
                {telecom.activeItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <ChevronRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-signal"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-surface-line bg-surface-light p-6 sm:p-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-dim">
                {telecom.passiveTitle}
              </h3>
              <ul className="mt-5 space-y-3">
                {telecom.passiveItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink-dark"
                  >
                    <ChevronRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-dim"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Representative Telecom Deployment Scope — stacked cards on mobile, table on desktop */}
          <div className="mt-10 space-y-4 md:hidden">
            {telecom.scopeRows.map((row) => (
              <div
                key={row.vertical}
                className="rounded-sm border border-surface-line bg-white overflow-hidden"
              >
                <div className="bg-navy px-4 py-3 text-sm font-bold text-white">
                  {row.vertical}
                </div>
                <dl className="divide-y divide-surface-line p-4 text-sm space-y-3">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Key Client Ecosystem
                    </dt>
                    <dd className="mt-1 text-ink-dark">{row.clients}</dd>
                  </div>
                  <div className="pt-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Scope of Execution
                    </dt>
                    <dd className="mt-1 text-ink-muted">{row.scope}</dd>
                  </div>
                  <div className="pt-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      Delivery Benchmark
                    </dt>
                    <dd className="mt-1 font-medium text-cyan-dim">
                      {row.benchmark}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-10 hidden md:block overflow-x-auto rounded-sm border border-surface-line">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-4 font-mono text-[11px] uppercase tracking-[0.14em]">
                    Domain Vertical
                  </th>
                  <th className="p-4 font-mono text-[11px] uppercase tracking-[0.14em]">
                    Key Client Ecosystem
                  </th>
                  <th className="p-4 font-mono text-[11px] uppercase tracking-[0.14em]">
                    Scope of Execution
                  </th>
                  <th className="p-4 font-mono text-[11px] uppercase tracking-[0.14em]">
                    Delivery Benchmark
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-line bg-white">
                {telecom.scopeRows.map((row) => (
                  <tr key={row.vertical}>
                    <td className="p-4 font-semibold text-ink-dark align-top">
                      {row.vertical}
                    </td>
                    <td className="p-4 text-ink-muted align-top">
                      {row.clients}
                    </td>
                    <td className="p-4 text-ink-muted align-top">{row.scope}</td>
                    <td className="p-4 font-medium text-cyan-dim align-top">
                      {row.benchmark}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 02. FTTH, OLT & DWDM (Dark) */}
      <section
        id={ftth.id}
        className="scroll-mt-32 bg-blueprint-panel text-white border-b border-navy-border py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-fiber">
              {ftth.code} // OPTICAL TRANSPORT
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              {ftth.title}
            </h2>
            <p className="mt-2 text-base text-cyan-glow/90">{ftth.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-dim sm:text-base">
              {ftth.intro}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-sm border border-navy-border bg-navy-deep/85 p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                {ftth.ftthTitle}
              </h3>
              <ul className="mt-5 space-y-4">
                {ftth.ftthItems.map((item) => (
                  <li key={item.label} className="text-sm leading-relaxed">
                    <strong className="text-cyan-fiber">{item.label}: </strong>
                    <span className="text-ink-dim">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-navy-border bg-navy-deep/85 p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                {ftth.oltTitle}
              </h3>
              <ul className="mt-5 space-y-4">
                {ftth.oltItems.map((item) => (
                  <li key={item.label} className="text-sm leading-relaxed">
                    <strong className="text-amber-signal">{item.label}: </strong>
                    <span className="text-ink-dim">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 blueprint-frame rounded-sm border border-cyan-fiber/45 bg-navy p-6">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-fiber">
              {ftth.guaranteeTitle}
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-light sm:text-base">
              {ftth.guaranteeText}
            </p>
          </div>
        </div>
      </section>

      {/* 03. OFC, HDD & ROW (Light + dark schematic) */}
      <section
        id={ofc.id}
        className="scroll-mt-32 bg-blueprint-light text-ink-dark border-b border-surface-line py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-dim">
              {ofc.code} // TRENCHLESS &amp; STATUTORY
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              {ofc.title}
            </h2>
            <p className="mt-2 text-base font-medium text-ink-muted">
              {ofc.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {ofc.intro}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-sm border border-surface-line bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink-dark">
                {ofc.capabilitiesTitle}
              </h3>
              <ul className="mt-5 space-y-4">
                {ofc.capabilities.map((item) => (
                  <li key={item.label} className="text-sm leading-relaxed">
                    <strong className="text-ink-dark">{item.label}: </strong>
                    <span className="text-ink-muted">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-surface-line bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink-dark">
                {ofc.rowTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {ofc.rowIntro}
              </p>
              <ul className="mt-4 space-y-4">
                {ofc.rowItems.map((item) => (
                  <li key={item.label} className="text-sm leading-relaxed">
                    <strong className="text-ink-dark">{item.label}: </strong>
                    <span className="text-ink-muted">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <UndergroundHddSvg />
          </div>
        </div>
      </section>

      {/* 04. Fiber Network O&M (Dark) */}
      <section
        id={om.id}
        className="scroll-mt-32 bg-blueprint-dark text-white border-b border-navy-border py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-fiber">
              {om.code} // 24/7 UPTIME &amp; SLA
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              {om.title}
            </h2>
            <p className="mt-2 text-base text-cyan-glow/90">{om.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-dim sm:text-base">
              {om.intro}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-sm border border-amber-signal/40 bg-navy-panel p-6 sm:p-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-signal">
                {om.correctiveTitle}
              </h3>
              <ul className="mt-5 space-y-3">
                {om.correctiveItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-light">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-signal"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-cyan-fiber/40 bg-navy-panel p-6 sm:p-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-fiber">
                {om.preventiveTitle}
              </h3>
              <ul className="mt-5 space-y-3">
                {om.preventiveItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-light">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-fiber"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 rounded-sm border border-navy-border bg-navy-deep/85 p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-white">
              {om.governanceTitle}
            </h3>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {om.governanceItems.map((item) => (
                <div key={item.label} className="text-sm leading-relaxed">
                  <strong className="text-cyan-fiber">{item.label}: </strong>
                  <span className="text-ink-dim">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05. Electrical & Telecom Power Solutions (Light) */}
      <section
        id={electrical.id}
        className="scroll-mt-32 bg-white text-ink-dark border-b border-surface-line py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-dim">
              {electrical.code} // POWER &amp; EARTHING
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              {electrical.title}
            </h2>
            <p className="mt-2 text-base font-medium text-ink-muted">
              {electrical.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {electrical.intro}
            </p>
          </div>

          <h3 className="mt-10 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-dim">
            {electrical.capabilitiesTitle}
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {electrical.capabilities.map((item, idx) => (
              <div
                key={item.label}
                className="rounded-sm border border-surface-line bg-surface-light p-6"
              >
                <span className="font-mono text-xs font-semibold text-cyan-dim">
                  0{idx + 1}
                </span>
                <h4 className="mt-2 font-display text-lg font-bold text-ink-dark">
                  {item.label}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06. Smart Mobility: Traffic Signals & PIS (Dark) */}
      <section
        id={smartMobility.id}
        className="scroll-mt-32 bg-blueprint-panel text-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-fiber">
              {smartMobility.code} // URBAN TRANSIT
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              {smartMobility.title}
            </h2>
            <p className="mt-2 text-base text-cyan-glow/90">
              {smartMobility.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-dim sm:text-base">
              {smartMobility.intro}
            </p>
          </div>

          <div className="mt-10">
            <SmartCitySvg />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-sm border border-navy-border bg-navy-deep/85 p-6 sm:p-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-signal">
                {smartMobility.pisBanner}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold">
                {smartMobility.pisTitle}
              </h3>
              <ul className="mt-4 space-y-4">
                {smartMobility.pisItems.map((item) => (
                  <li key={item.label} className="text-sm leading-relaxed">
                    <strong className="text-cyan-fiber">{item.label}: </strong>
                    <span className="text-ink-dim">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-navy-border bg-navy-deep/85 p-6 sm:p-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-fiber">
                {smartMobility.trafficBanner}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold">
                {smartMobility.trafficTitle}
              </h3>
              <ul className="mt-4 space-y-4">
                {smartMobility.trafficItems.map((item) => (
                  <li key={item.label} className="text-sm leading-relaxed">
                    <strong className="text-amber-signal">{item.label}: </strong>
                    <span className="text-ink-dim">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 rounded-sm border border-navy-border bg-navy-deep/85 p-6 sm:p-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#47BBE5]">
              TURNKEY EXECUTION
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              {methodology.title}
            </h3>
            <p className="mt-2 max-w-3xl text-sm text-ink-dim">
              {methodology.subtitle}
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {methodology.phases.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-sm border border-navy-border bg-navy-panel/90 p-5"
                >
                  <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#47BBE5]">
                    {step.phase}
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-white">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-dim">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-sm border border-cyan-fiber/35 bg-navy p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold">
                {company.tagline}
              </h3>
              <p className="mt-1 text-sm text-ink-dim">
                Talk to our team about your project scope and timeline.
              </p>
            </div>
            <Link
              href="/contact/"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-amber-signal px-6 py-3 text-sm font-semibold text-white hover:bg-amber-hover"
            >
              {navigation.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
