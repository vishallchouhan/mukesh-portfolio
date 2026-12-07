"use client";

import { ArrowRight, Mail } from "lucide-react";
import { motion } from "motion/react";
import { SITE_CONFIG } from "@/lib/portfolio-data";
import { HeroVisual } from "@/components/hero-visual";
import { SocialLinks } from "@/components/social-links";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-18 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Hero copy & actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="lg:col-span-7"
          >
            {/* Availability Indicator */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]"
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-zinc-200">
                {SITE_CONFIG.availabilityText}
              </span>
            </div>

            {/* Eyebrow */}
            <p className="mb-4 font-mono text-xs font-medium tracking-[0.2em] text-violet-300 uppercase sm:text-[13px]">
              {SITE_CONFIG.eyebrow}
            </p>

            {/* Main Heading */}
            <h1
              id="hero-heading"
              className="max-w-2xl text-[2.25rem] font-semibold tracking-[-0.03em] text-zinc-50 leading-[1.08] sm:text-5xl lg:text-[3.6rem] xl:text-[4.1rem]"
            >
              Building{" "}
              <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-indigo-300 bg-clip-text text-transparent">
                digital
              </span>{" "}
              experiences that make an impact.
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
              {SITE_CONFIG.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#work"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(124,58,237,0.65)] transition-[transform,box-shadow,filter] duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_12px_28px_-6px_rgba(124,58,237,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b]"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-zinc-100 transition-[transform,colors,border-color] duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b]"
              >
                <Mail
                  className="h-4 w-4 text-zinc-300 transition-colors duration-200 group-hover:text-violet-300"
                  aria-hidden="true"
                />
                <span>Let&apos;s Talk</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:gap-5">
              <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase">
                Connect
              </span>
              <SocialLinks variant="hero" />
            </div>
          </motion.div>

          {/* Right column: Abstract 3D-inspired CSS composition */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
