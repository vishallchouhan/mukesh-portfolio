import { SITE_CONFIG } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-zinc-400 sm:flex-row sm:px-8 lg:px-10">
        <p>
          &copy; 2026 {SITE_CONFIG.shortName}. All rights reserved.
        </p>
        <p className="font-mono tracking-[0.14em] text-zinc-400 uppercase">
          {SITE_CONFIG.eyebrow}
        </p>
      </div>
    </footer>
  );
}
