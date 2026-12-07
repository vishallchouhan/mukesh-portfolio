"use client";

import { BookOpen, Check } from "lucide-react";
import { motion } from "motion/react";
import { ABOUT_CONTENT, SKILL_GROUPS } from "@/lib/portfolio-data";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  const { established, learning } = SKILL_GROUPS;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/[0.08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-violet-300 uppercase">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-4xl"
            >
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-7 text-zinc-300">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Skills: Established vs Learning strictly separated */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.06, ease: EASE_OUT }}
            className="space-y-6 lg:col-span-6"
          >
            {/* Core / Established Technologies */}
            <div className="rounded-2xl border border-white/10 bg-[#0d0d14]/90 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-medium text-zinc-100">
                    {established.label}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    {established.description}
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/15 text-violet-200">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <ul
                className="mt-5 flex flex-wrap gap-2"
                aria-label={established.label}
              >
                {established.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Currently Learning Technologies */}
            <div className="rounded-2xl border border-dashed border-violet-400/35 bg-violet-500/[0.04] p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-medium text-zinc-100">
                      {learning.label}
                    </h3>
                    <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] tracking-wider text-violet-200 uppercase">
                      In Progress
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-300">
                    {learning.description}
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/15 text-violet-200">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <ul
                className="mt-5 flex flex-wrap gap-2"
                aria-label={learning.label}
              >
                {learning.items.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-violet-400/25 bg-[#0d0d16] px-3 py-1.5 font-mono text-xs text-violet-200"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
