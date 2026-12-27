import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-blueprint-light py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl rounded-lg border border-surface-line bg-white p-8 sm:p-10 text-center shadow-soft">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#187FB0]">
          ERROR 404
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#2D3A49] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4F6073] sm:text-base">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#2D3A49] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D2733]"
          >
            <ArrowLeft className="h-4 w-4 text-[#47BBE5]" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/contact/"
            className="inline-flex items-center justify-center rounded-sm border border-[#249FD4] bg-white px-5 py-2.5 text-sm font-semibold text-[#187FB0] transition-colors hover:bg-[#EAF5FB]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
