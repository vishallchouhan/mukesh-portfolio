import { Code2, Layers, Zap } from "lucide-react";
import { CAPABILITIES } from "@/lib/portfolio-data";

const CAPABILITY_ICONS = [Code2, Layers, Zap] as const;

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative border-t border-white/[0.08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-violet-300 uppercase">
            Capabilities
          </p>
          <h2
            id="capabilities-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-4xl"
          >
            Focused engineering paired with clean design sensibility.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CAPABILITIES.map((item, idx) => {
            const Icon = CAPABILITY_ICONS[idx] ?? Code2;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-white/10 bg-[#0d0d14]/90 p-6 transition-colors duration-200 hover:border-indigo-400/40"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    {item.index}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-medium text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-zinc-300">
                  {item.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2 text-xs text-zinc-200"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-violet-400"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
