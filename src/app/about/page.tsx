import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import {
  about,
  company,
  navigation,
  organization,
  pledge,
  seoMeta,
  visionMissionValues,
  whyChooseUs,
} from "@/content/site-content";

export const metadata: Metadata = {
  title: seoMeta.about.title,
  description: seoMeta.about.description,
  openGraph: {
    title: seoMeta.about.title,
    description: seoMeta.about.description,
  },
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="ABOUT US // AT A GLANCE"
        title="About Fusion Infotech"
        subtitle={about.subtitle}
        meta={`GSTIN: ${company.contact.gstin} // ${company.address.city}, ${company.address.state}`}
      />

      {/* Quick At-a-Glance Navigation Strip */}
      <div className="border-b border-surface-line bg-[#F3F6F9]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#2D3A49]">
            All key details about Fusion Infotech in short — explore further:
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/projects-and-clients/"
              className="rounded-sm border border-[#249FD4]/50 bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#187FB0] hover:bg-[#EAF5FB]"
            >
              Working Partners →
            </Link>
            <Link
              href="/services/"
              className="rounded-sm border border-surface-line bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#2D3A49] hover:border-[#249FD4]"
            >
              Technologies →
            </Link>
            <Link
              href="/safety-and-quality/"
              className="rounded-sm border border-surface-line bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-[#2D3A49] hover:border-[#249FD4]"
            >
              Commitments →
            </Link>
          </div>
        </div>
      </div>

      {/* Overview & Value Proposition (Light) */}
      <section className="bg-white text-ink-dark border-b border-surface-line py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6 space-y-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-dim">
                OVERVIEW
              </div>
              {about.paragraphs.map((p) => (
                <p
                  key={p.slice(0, 24)}
                  className="text-base leading-relaxed text-ink-muted"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="rounded-sm border border-surface-line bg-surface-light p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-dim">
                  Corporate Quick Facts
                </div>
                <dl className="mt-4 divide-y divide-surface-line">
                  {company.quickFacts.map((fact) => (
                    <div key={fact.label} className="py-3.5 first:pt-0 last:pb-0">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-ink-dark">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-dim">
              KEY STRENGTHS
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink-dark">
              {about.valuePropositionTitle}
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {about.valueProposition.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-sm border border-surface-line bg-surface-light p-6"
                >
                  <span className="font-mono text-xs font-semibold text-cyan-dim">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission (Dark) */}
      <section className="bg-blueprint-panel border-b border-navy-border py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-fiber">
              STRATEGIC COMPASS
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              {visionMissionValues.title}
            </h2>
            <p className="mt-2 text-base text-ink-dim">
              {visionMissionValues.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="blueprint-frame rounded-sm border border-cyan-fiber/35 bg-navy-deep/85 p-6 sm:p-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-fiber">
                {visionMissionValues.visionTitle}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-ink-light sm:text-lg">
                {visionMissionValues.visionText}
              </p>
            </div>

            <div className="blueprint-frame rounded-sm border border-amber-signal/35 bg-navy-deep/85 p-6 sm:p-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-signal">
                {visionMissionValues.missionTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {visionMissionValues.missionItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-light sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-amber-signal"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Six Pillars */}
          <div className="mt-14">
            <h3 className="font-display text-2xl font-bold text-white">
              {visionMissionValues.valuesTitle}
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visionMissionValues.values.map((val) => (
                <div
                  key={val.code}
                  className="rounded-sm border border-navy-border bg-navy/85 p-6"
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-fiber">
                    PILLAR {val.code}
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold text-white">
                    {val.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-dim">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Organizational Structure & Governance (Light) */}
      <section className="bg-blueprint-light text-ink-dark border-b border-surface-line py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-dim">
              GOVERNANCE
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              {organization.title}
            </h2>
            <p className="mt-2 text-base font-medium text-ink-muted">
              {organization.subtitle}
            </p>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {organization.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>

          {/* 4-tier hierarchy schematic */}
          <div className="mt-12">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-dim">
              {organization.hierarchyTitle}
            </h3>
            <div className="mt-5 space-y-3">
              {organization.hierarchy.map((tier, idx) => (
                <div key={tier.tier} className="relative">
                  {idx > 0 && (
                    <div
                      className="mx-auto h-3 w-px bg-cyan-dim/60 -mt-3 mb-0"
                      aria-hidden="true"
                    />
                  )}
                  <div
                    className={`rounded-sm border p-5 sm:p-6 ${
                      idx === 0
                        ? "border-navy bg-navy text-white"
                        : idx === 1
                        ? "border-navy-border bg-navy-panel text-white"
                        : "border-surface-line bg-white text-ink-dark"
                    }`}
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h4 className="font-display text-base font-bold tracking-wide sm:text-lg">
                        {tier.title}
                      </h4>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                          idx < 2 ? "text-cyan-fiber" : "text-cyan-dim"
                        }`}
                      >
                        {tier.tier}
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        idx < 2 ? "text-ink-dim" : "text-ink-muted"
                      }`}
                    >
                      {tier.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Operational advantages */}
          <div className="mt-14">
            <h3 className="font-display text-2xl font-bold text-ink-dark">
              {organization.advantagesTitle}
            </h3>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {organization.advantages.map((adv) => (
                <div
                  key={adv.title}
                  className="rounded-sm border border-surface-line bg-white p-6"
                >
                  <h4 className="font-display text-lg font-bold text-ink-dark">
                    {adv.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {adv.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner & Corporate Pledge (Dark) */}
      <section className="bg-blueprint-dark py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#47BBE5]">
              WHY CHOOSE FUSION INFOTECH
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold">
              {whyChooseUs.title}
            </h2>
            <p className="mt-2 text-base text-ink-dim">{whyChooseUs.subtitle}</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.items.map((item) => (
              <div
                key={item.label}
                className="rounded-sm border border-navy-border bg-navy-panel/85 p-5"
              >
                <h3 className="font-display text-base font-bold text-white">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-sm border border-amber-signal/40 bg-navy-panel p-6 sm:p-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-signal">
                {pledge.title}
              </div>
              <ul className="mt-3 space-y-2">
                {pledge.lines.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm sm:text-base">
                    <span className="text-amber-signal" aria-hidden="true">
                      ✦
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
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
