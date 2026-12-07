import { Code2, Layers, Sparkles, Terminal } from "lucide-react";

export function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="perspective-stage relative mx-auto flex h-[296px] w-full max-w-[380px] items-center justify-center select-none sm:h-[360px] sm:max-w-[400px] lg:h-[390px]"
    >
      {/* Restrained violet & indigo ambient glow */}
      <div className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_45%_45%,rgba(139,92,246,0.22),rgba(99,102,241,0.1)_48%,transparent_72%)] blur-2xl" />

      {/* Static architectural 3D CSS composition */}
      <div
        className="preserve-3d relative h-[228px] w-[228px] sm:h-[292px] sm:w-[292px]"
        style={{
          transform: "rotateX(9deg) rotateY(-13deg)",
        }}
      >
        {/* Subtle orbital ring frame */}
        <div
          className="pointer-events-none absolute -inset-3.5 rounded-full border border-violet-400/20 sm:-inset-5"
          style={{
            transform: "rotateX(70deg) rotateY(-12deg)",
          }}
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-violet-300 shadow-[0_0_10px_rgba(167,139,250,0.85)]" />
        </div>

        {/* Back layer: Wireframe glass plane */}
        <div
          className="preserve-3d absolute inset-2 rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/[0.08] via-indigo-500/[0.03] to-transparent"
          style={{
            transform: "translateZ(-42px) translateX(16px) translateY(16px)",
          }}
        >
          <div
            className="h-full w-full rounded-3xl opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>

        {/* Middle layer: Primary obsidian 3D glass card */}
        <div
          className="preserve-3d absolute inset-0 rounded-3xl border border-white/15 bg-gradient-to-br from-[#161624]/95 via-[#0e0e18]/95 to-[#09090f]/95 p-4 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] sm:p-5"
          style={{
            transform: "translateZ(12px)",
          }}
        >
          <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />

          {/* Minimal window bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-violet-400/75" />
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
              <Terminal className="h-2.5 w-2.5 text-violet-300" />
              <span>app/page.tsx</span>
            </div>
          </div>

          {/* Geometric interface wireframe */}
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl border border-violet-400/25 bg-gradient-to-br from-violet-500/15 via-indigo-500/10 to-transparent p-3">
              <div className="flex items-center justify-between">
                <div className="h-2 w-14 rounded-full bg-violet-300/65" />
                <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              </div>
              <div className="mt-2.5 space-y-2">
                <div className="h-2 w-4/5 rounded-full bg-white/25" />
                <div className="h-2 w-3/5 rounded-full bg-white/15" />
              </div>
              <div className="mt-3.5 flex gap-2">
                <div className="h-5 w-16 rounded-full bg-gradient-to-r from-violet-500/80 to-indigo-500/80" />
                <div className="h-5 w-14 rounded-full border border-white/15 bg-white/[0.05]" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                <div className="h-5 w-5 rounded-md border border-violet-400/35 bg-violet-500/15 p-1">
                  <div className="h-full w-full rounded-xs bg-violet-300/75" />
                </div>
                <div className="mt-2.5 h-2 w-12 rounded-full bg-white/25" />
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/12" />
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                <div className="h-5 w-5 rounded-md border border-indigo-400/35 bg-indigo-500/15 p-1">
                  <div className="h-full w-full rounded-full bg-indigo-300/75" />
                </div>
                <div className="mt-2.5 h-2 w-10 rounded-full bg-white/25" />
                <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-white/12" />
              </div>
            </div>
          </div>
        </div>

        {/* Front floating chip 1 */}
        <div
          className="preserve-3d absolute -top-4 right-0 rounded-2xl border border-violet-400/35 bg-[#12121d]/95 px-3 py-2 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.8)] sm:-right-6 sm:px-3.5 sm:py-2.5"
          style={{
            transform: "translateZ(48px)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/30 to-indigo-500/30 text-violet-200 ring-1 ring-violet-400/35">
              <Code2 className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-wider text-violet-300 uppercase">
                Stack
              </p>
              <p className="text-xs font-medium text-zinc-100">
                Next.js · TS
              </p>
            </div>
          </div>
        </div>

        {/* Front floating chip 2 */}
        <div
          className="preserve-3d absolute -bottom-4 left-0 rounded-2xl border border-white/15 bg-[#12121d]/95 px-3 py-2 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.8)] sm:-left-6 sm:px-3.5 sm:py-2.5"
          style={{
            transform: "translateZ(36px)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/30 to-violet-500/20 text-indigo-200 ring-1 ring-indigo-400/35">
              <Layers className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-wider text-zinc-300 uppercase">
                Focus
              </p>
              <p className="text-xs font-medium text-zinc-100">
                UI &amp; Frontend
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
