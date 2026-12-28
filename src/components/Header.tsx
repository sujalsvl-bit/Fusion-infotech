"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { navigation } from "@/content/site-content";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-surface-line shadow-sm"
          : "bg-white border-b border-surface-line"
      }`}
    >
      {/* Subtle top brand bar echoing the Fusion Infotech logo colors */}
      <div
        className="h-[3px] w-full bg-gradient-to-r from-[#2D3A49] via-[#249FD4] to-[#47BBE5]"
        aria-hidden="true"
      />

      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo variant="dark" />

        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Primary navigation"
        >
          {navigation.items.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-signal ${
                  active
                    ? "text-[#187FB0] font-semibold"
                    : "text-[#2D3A49] hover:text-[#187FB0]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-[#249FD4]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/contact/"
            className="inline-flex items-center gap-2 rounded-sm bg-[#2D3A49] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D2733] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#249FD4]"
          >
            <span>{navigation.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#47BBE5]" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex lg:hidden items-center justify-center rounded-sm border border-surface-line bg-surface-light p-2 text-[#2D3A49] hover:border-[#249FD4] hover:text-[#187FB0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#249FD4]"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Visible mobile page bar so all inner pages are immediately accessible */}
      <nav
        aria-label="Quick page navigation"
        className="no-scrollbar flex lg:hidden items-center gap-1.5 overflow-x-auto border-t border-surface-line/80 bg-[#F3F6F9] px-3 py-2"
      >
        {navigation.items.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                active
                  ? "bg-[#2D3A49] text-white"
                  : "bg-white text-[#2D3A49] border border-surface-line hover:border-[#249FD4] hover:text-[#187FB0]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-surface-line bg-white shadow-lg"
        >
          <nav
            className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {navigation.items.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-sm px-3.5 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#EAF5FB] text-[#187FB0] border-l-2 border-[#249FD4] font-semibold"
                      : "text-[#2D3A49] hover:bg-surface-light"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {active ? "ACTIVE" : "→"}
                  </span>
                </Link>
              );
            })}
            <Link
              href="/contact/"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-sm bg-[#2D3A49] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D2733]"
            >
              <span>{navigation.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 text-[#47BBE5]" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
