import { ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/portfolio-data";
import { SocialLinks } from "@/components/social-links";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-white/[0.08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#131320]/95 via-[#0d0d16]/95 to-[#08080d] p-7 sm:p-12 lg:p-14">
          {/* Restrained ambient corner glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-500/12 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-400"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-zinc-200">
                  {SITE_CONFIG.availabilityText}
                </span>
              </div>

              <h2
                id="contact-heading"
                className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-4xl"
              >
                Have a project in mind?{" "}
                <span className="bg-gradient-to-r from-violet-300 to-indigo-300 bg-clip-text text-transparent">
                  Let&apos;s build it together.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-6 text-zinc-300 sm:text-base sm:leading-7">
                Whether you need a modern business website, a product landing
                page, or a custom frontend build, feel free to reach out.
              </p>
            </div>

            <div className="flex w-full flex-col items-start gap-5 lg:w-auto lg:items-end">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.65)] transition-[transform,box-shadow,filter] duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_12px_28px_-6px_rgba(124,58,237,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d16] sm:w-auto"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="break-all">{SITE_CONFIG.email}</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <SocialLinks variant="compact" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
