import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import {
  company,
  navigation,
  pledge,
} from "@/content/site-content";

export function Footer() {
  return (
    <footer className="border-t-2 border-[#249FD4] bg-[#1D2733] text-ink-light pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top Row: Brand, Verticals, Quick Navigation & Direct Contact */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-dim">
              {company.tagline}
            </p>
            <p className="mt-3 font-mono text-[10px] leading-relaxed uppercase tracking-[0.12em] text-[#7BD2F4]">
              {company.verticalsBanner}
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-dim/85">
              {company.profileBadge}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={company.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#249FD4] px-3.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#1A87B8]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#47BBE5]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-dim transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#47BBE5]">
              {company.address.registeredLabel}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-dim">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#47BBE5]"
                  aria-hidden="true"
                />
                <span>
                  {company.address.line1}
                  <br />
                  {company.address.line2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#47BBE5]"
                  aria-hidden="true"
                />
                <a
                  href={company.contact.phoneHref}
                  className="hover:text-white"
                >
                  {company.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#47BBE5]"
                  aria-hidden="true"
                />
                <a
                  href={company.contact.emailHref}
                  className="hover:text-white break-all"
                >
                  {company.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#47BBE5]">
              {pledge.title}
            </h2>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-ink-dim">
              {pledge.lines.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="text-[#47BBE5]" aria-hidden="true">
                    ✦
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Corporate Quick Facts Strip (moved from Landing Page to Footer) */}
        <div className="mt-12 grid gap-4 rounded-sm border border-[#425569]/70 bg-[#25313F]/80 p-5 sm:grid-cols-2 lg:grid-cols-4">
          {company.quickFacts.map((fact) => (
            <div key={fact.label} className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#47BBE5]">
                {fact.label}
              </div>
              <div className="mt-1 text-xs leading-relaxed text-white">
                {fact.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-[#425569]/60 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] sm:text-[11px] leading-relaxed tracking-[0.06em] sm:tracking-[0.1em] text-ink-dim break-words">
            {company.closingLine}
          </p>
          <p className="font-mono text-[11px] text-ink-dim/80 shrink-0">
            © {company.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
