"use client";

import { Briefcase, Calendar, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { EDUCATION_ITEMS, EXPERIENCE_ITEMS } from "@/lib/portfolio-data";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-white/[0.08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Heading + Education */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="flex flex-col justify-between gap-10 lg:col-span-4"
          >
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-violet-300 uppercase">
                Experience
              </p>
              <h2
                id="experience-heading"
                className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-4xl"
              >
                Career &amp; Education
              </h2>
              <p className="mt-4 text-sm leading-6 text-zinc-300">
                Professional roles across web development and Digital HSE,
                alongside academic foundations in computer applications.
              </p>
            </div>

            {/* Education Block */}
            <div className="rounded-2xl border border-white/10 bg-[#0d0d14]/90 p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/15 text-violet-200">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-mono text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">
                  Education
                </h3>
              </div>

              <ul className="mt-5 space-y-4">
                {EDUCATION_ITEMS.map((edu) => (
                  <li
                    key={edu.id}
                    className="border-b border-white/[0.08] pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-medium text-zinc-100">
                        {edu.degree}
                      </p>
                      <span className="font-mono text-xs text-zinc-400">
                        {edu.duration}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-300">
                      {edu.institution}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right column: Experience Timeline */}
          <div className="lg:col-span-8">
            <div className="relative pl-6 sm:pl-8">
              {/* Vertical timeline line */}
              <div
                className="absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-violet-400/60 via-white/15 to-transparent sm:left-[9px]"
                aria-hidden="true"
              />

              <ol className="space-y-6">
                {EXPERIENCE_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: EASE_OUT,
                    }}
                    className="relative"
                  >
                    {/* Timeline node */}
                    <span
                      className={
                        item.isCurrent
                          ? "absolute top-7 -left-6 flex h-4 w-4 items-center justify-center rounded-full border border-emerald-400/60 bg-[#07070b] sm:-left-8 sm:h-5 sm:w-5"
                          : "absolute top-7 -left-6 flex h-4 w-4 items-center justify-center rounded-full border border-violet-400/45 bg-[#07070b] sm:-left-8 sm:h-5 sm:w-5"
                      }
                      aria-hidden="true"
                    >
                      <span
                        className={
                          item.isCurrent
                            ? "h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]"
                            : "h-1.5 w-1.5 rounded-full bg-violet-400"
                        }
                      />
                    </span>

                    <article className="rounded-2xl border border-white/10 bg-[#0d0d14]/90 p-6 transition-colors duration-200 hover:border-violet-400/35 sm:p-7">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-3.5">
                          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-200">
                            <Briefcase className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="text-lg font-medium text-zinc-100">
                              {item.role}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-violet-300">
                              {item.company}
                            </p>
                          </div>
                        </div>

                        <span
                          className={
                            item.isCurrent
                              ? "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300"
                              : "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300"
                          }
                        >
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          <span>{item.duration}</span>
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-7 text-zinc-300 sm:text-base">
                        {item.description}
                      </p>
                    </article>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
