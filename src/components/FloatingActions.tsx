"use client";

import { MessageCircle, Phone } from "lucide-react";
import { company } from "@/content/site-content";

export function FloatingActions() {
  return (
    <div
      className="fixed bottom-4 inset-x-4 z-40 flex items-center justify-between gap-3 md:hidden pointer-events-none"
      aria-label="Quick contact actions"
    >
      <a
        href={company.contact.phoneHref}
        className="pointer-events-auto inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#2D3A49]/20 bg-[#2D3A49] px-4 py-3 text-sm font-semibold text-white shadow-lg active:scale-[0.98]"
        aria-label={`Call ${company.name} on ${company.contact.phoneDisplay}`}
      >
        <Phone className="h-4 w-4 text-[#47BBE5]" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={company.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#249FD4] px-4 py-3 text-sm font-semibold text-white shadow-lg active:scale-[0.98]"
        aria-label={`WhatsApp ${company.name}`}
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
