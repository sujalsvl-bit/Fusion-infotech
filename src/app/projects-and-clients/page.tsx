import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PartnerLogo } from "@/components/PartnerLogo";
import {
  clients,
  navigation,
  seoMeta,
  serviceDetails,
  whyChooseUs,
} from "@/content/site-content";

export const metadata: Metadata = {
  title: seoMeta.projects.title,
  description: seoMeta.projects.description,
  openGraph: {
    title: seoMeta.projects.title,
    description: seoMeta.projects.description,
  },
};

export default function ProjectsAndClientsPage() {
  return (
    <div>
      <PageHero
        eyebrow="WORKING PARTNERS & DELIVERED BENCHMARKS"
        title="Clients & Delivered Commitments"
        subtitle="Working partners with their logos, execution scope, and documented delivery benchmarks across telecom, broadband, and smart urban infrastructure."
      />

      {/* Client list — TEXT ONLY, no logos */}
      <section className="bg-white text-ink-dark border-b border-surface-line py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-3xl text-base leading-relaxed text-ink-muted">
            {clients.intro}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {clients.list.map((client, idx) => (
              <div
                key={client.name}
                className="flex flex-col justify-between rounded-sm border border-surface-line bg-surface-light p-5 transition-colors hover:border-ink-dark/30"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-dim">
                      PARTNER 0{idx + 1}
                    </span>
                  </div>
                  <PartnerLogo id={client.logoId} name={client.name} />
                  <h2 className="mt-4 font-display text-lg font-bold text-ink-dark">
                    {client.name}
                  </h2>
                </div>
                <p className="mt-4 border-t border-surface-line pt-3 text-sm leading-snug text-ink-muted">
                  {client.work}
                </p>
              </div>
            ))}
          </div>

          {/* Representative Telecom Deployment Scope */}
          <div className="mt-14">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#187FB0]">
              DELIVERED COMMITMENTS &amp; BENCHMARKS
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink-dark">
              {serviceDetails.telecom.scopeTitle}
            </h2>
            <div className="mt-5 space-y-4 md:hidden">
              {serviceDetails.telecom.scopeRows.map((row) => (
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

            <div className="mt-5 hidden md:block overflow-x-auto rounded-sm border border-surface-line">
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
                  {serviceDetails.telecom.scopeRows.map((row) => (
                    <tr key={row.vertical}>
                      <td className="p-4 font-semibold text-ink-dark align-top">
                        {row.vertical}
                      </td>
                      <td className="p-4 text-ink-muted align-top">
                        {row.clients}
                      </td>
                      <td className="p-4 text-ink-muted align-top">
                        {row.scope}
                      </td>
                      <td className="p-4 font-medium text-cyan-dim align-top">
                        {row.benchmark}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Open slot for future case studies */}
      <section className="bg-blueprint-light text-ink-dark border-b border-surface-line py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-dashed border-cyan-dim/60 bg-white/80 p-8 sm:p-10 text-center">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-dim">
              {clients.caseStudiesPlaceholder.label}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink-dark">
              {clients.caseStudiesPlaceholder.title}
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              {clients.caseStudiesPlaceholder.note}
            </p>
          </div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="bg-blueprint-dark text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold">
                {whyChooseUs.title}
              </h2>
              <p className="mt-2 text-base text-ink-dim">
                {whyChooseUs.subtitle}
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

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.items.map((item) => (
              <div
                key={item.label}
                className="rounded-sm border border-navy-border bg-navy-panel/85 p-6"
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
        </div>
      </section>
    </div>
  );
}
