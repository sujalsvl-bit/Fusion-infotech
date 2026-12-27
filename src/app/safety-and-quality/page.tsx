import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import {
  hseQuality,
  methodology,
  navigation,
  organization,
  pledge,
  seoMeta,
  serviceDetails,
} from "@/content/site-content";

export const metadata: Metadata = {
  title: seoMeta.safety.title,
  description: seoMeta.safety.description,
  openGraph: {
    title: seoMeta.safety.title,
    description: seoMeta.safety.description,
  },
};

export default function SafetyAndQualityPage() {
  return (
    <div>
      <PageHero
        eyebrow="COMMITMENTS, HSE & QA/QC"
        title="Our Commitments & Standards"
        subtitle="Corporate pledge, zero-incident safety protocol, technocrat-led QA/QC policy, optical precision guarantee, and turnkey SLA execution standards."
      />

      {/* Corporate Pledge Banner */}
      <section className="bg-blueprint-dark text-white border-b border-navy-border py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="blueprint-frame rounded-sm border border-[#47BBE5]/45 bg-navy-panel p-6 sm:p-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#47BBE5]">
              {pledge.title}
            </div>
            <ul className="mt-4 grid gap-4 md:grid-cols-3">
              {pledge.lines.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-sm sm:text-base font-medium text-white"
                >
                  <span className="text-[#47BBE5]" aria-hidden="true">
                    ✦
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Intro + Two Policy Pillars */}
      <section className="bg-white text-ink-dark border-b border-surface-line py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-3xl text-base leading-relaxed text-ink-muted">
            {hseQuality.intro}
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Safety Protocol */}
            <div className="rounded-sm border border-navy-border bg-navy p-6 sm:p-8 text-white">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-signal">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {hseQuality.safetyTitle}
              </div>
              <ul className="mt-6 space-y-5">
                {hseQuality.safetyItems.map((item) => (
                  <li key={item.label} className="text-sm leading-relaxed">
                    <strong className="block font-display text-base text-white">
                      {item.label}
                    </strong>
                    <span className="mt-1 block text-ink-dim">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quality Assurance */}
            <div className="rounded-sm border border-surface-line bg-surface-light p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-dim">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {hseQuality.qualityTitle}
              </div>
              <ul className="mt-6 space-y-5">
                {hseQuality.qualityItems.map((item) => (
                  <li key={item.label} className="text-sm leading-relaxed">
                    <strong className="block font-display text-base text-ink-dark">
                      {item.label}
                    </strong>
                    <span className="mt-1 block text-ink-muted">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-sm border border-[#249FD4]/45 bg-[#EAF5FB] p-6">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#187FB0]">
                {serviceDetails.ftth.guaranteeTitle}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-dark">
                {serviceDetails.ftth.guaranteeText}
              </p>
            </div>
            <div className="rounded-sm border border-surface-line bg-surface-light p-6">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#187FB0]">
                {serviceDetails.om.governanceTitle}
              </div>
              <ul className="mt-2.5 space-y-2 text-sm text-ink-muted">
                {serviceDetails.om.governanceItems.map((g) => (
                  <li key={g.label}>
                    <strong className="text-ink-dark">{g.label}: </strong>
                    {g.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="font-display text-2xl font-bold text-ink-dark">
              {methodology.title}
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              {methodology.intro}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {methodology.phases.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-sm border border-surface-line bg-surface-light p-5"
                >
                  <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#187FB0]">
                    {step.phase}
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-ink-dark">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Governance Link & Corporate Pledge */}
      <section className="bg-blueprint-dark text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-5 rounded-sm border border-navy-border bg-navy-panel p-5 sm:p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-fiber">
                {organization.hierarchy[1].tier}
              </div>
              <h2 className="mt-2 font-display text-lg font-bold text-white">
                {organization.hierarchy[1].title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                {organization.hierarchy[1].detail}
              </p>
            </div>

            <div className="min-w-0 lg:col-span-7 blueprint-frame rounded-sm border border-amber-signal/40 bg-navy-panel p-5 sm:p-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-signal">
                {pledge.title}
              </div>
              <ul className="mt-4 space-y-2.5">
                {pledge.lines.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-sm font-medium text-white sm:text-base"
                  >
                    <span className="text-amber-signal" aria-hidden="true">
                      ✦
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-sm bg-amber-signal px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-hover"
                >
                  {navigation.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
