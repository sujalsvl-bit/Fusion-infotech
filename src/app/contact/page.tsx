import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import {
  company,
  contactForm,
  seoMeta,
} from "@/content/site-content";

export const metadata: Metadata = {
  title: seoMeta.contact.title,
  description: seoMeta.contact.description,
  openGraph: {
    title: seoMeta.contact.title,
    description: seoMeta.contact.description,
  },
};

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow={contactForm.panelStatus}
        title={contactForm.heading}
        subtitle={contactForm.description}
        meta={`GSTIN: ${company.contact.gstin} // ${company.address.city}, ${company.address.state}`}
      />

      <section className="bg-blueprint-panel text-white border-b border-navy-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Direct Contact Details */}
            <div className="min-w-0 lg:col-span-5 space-y-6">
              <div className="rounded-sm border border-navy-border bg-navy-deep/85 p-5 sm:p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-cyan-fiber"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-fiber">
                      {company.address.registeredLabel}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-light">
                      {company.address.line1}
                      <br />
                      {company.address.line2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-navy-border pt-5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-cyan-fiber"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-fiber">
                      Mobile
                    </div>
                    <a
                      href={company.contact.phoneHref}
                      className="mt-1.5 block text-base font-medium text-white hover:text-cyan-fiber"
                    >
                      {company.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-navy-border pt-5">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-cyan-fiber"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-fiber">
                      Email
                    </div>
                    <a
                      href={company.contact.emailHref}
                      className="mt-1.5 block break-all text-base font-medium text-white hover:text-cyan-fiber"
                    >
                      {company.contact.email}
                    </a>
                  </div>
                </div>

                <div className="border-t border-navy-border pt-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-fiber">
                    GSTIN
                  </div>
                  <p className="mt-1 font-mono text-sm text-white">
                    {company.contact.gstinQuickFact}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 border-t border-navy-border pt-5">
                  <a
                    href={company.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-cyan-fiber/45 bg-navy-panel px-4 py-2.5 text-sm font-medium text-cyan-fiber hover:border-cyan-fiber hover:bg-cyan-fiber/10"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp {company.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="min-w-0 lg:col-span-7">
              <div className="blueprint-frame rounded-sm border border-cyan-fiber/40 bg-navy/95 p-4 sm:p-8 shadow-fiber overflow-hidden">
                <div className="mb-6 flex items-center justify-between border-b border-navy-border pb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-fiber">
                    <span className="h-2 w-2 rounded-full bg-cyan-fiber animate-node-pulse" />
                    {contactForm.panelStatus}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-dim">
                    ENQUIRY FORM
                  </span>
                </div>
                <EnquiryForm idPrefix="contact-enquiry" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="bg-surface-light text-ink-dark py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-dim">
                LOCATION MAP
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink-dark">
                {company.address.label} — Adajan, Surat
              </h2>
            </div>
            <p className="font-mono text-xs text-ink-muted break-words">
              {company.address.full}
            </p>
          </div>
          <div className="overflow-hidden rounded-sm border border-surface-line bg-white shadow-sm">
            <iframe
              title="Fusion Infotech Office Location — Adajan, Surat, Gujarat"
              src={company.address.mapEmbedUrl}
              className="h-[280px] sm:h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
