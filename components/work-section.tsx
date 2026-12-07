import { ArrowUpRight, Clock, Code2, Globe } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/portfolio-data";

function formatDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const hasProjectUrl = Boolean(project.liveUrl || project.repoUrl);
  const domain = project.liveUrl ? formatDomain(project.liveUrl) : null;

  return (
    <article className="group relative flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0d0d14]/90 p-6 transition-[border-color,background-color] duration-200 hover:border-violet-400/45 hover:bg-[#11111b]">
      <div
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs tracking-wider text-zinc-400">
              {project.index}
            </span>
            {domain ? (
              <span className="font-mono text-[11px] text-zinc-400">
                · {domain}
              </span>
            ) : null}
          </div>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors duration-200 group-hover:border-violet-400/35 group-hover:text-violet-200">
            <Globe className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <h3 className="mt-5 text-xl font-medium tracking-tight text-zinc-100 transition-colors group-hover:text-white">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-zinc-300">
          {project.summary}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-5 border-t border-white/[0.08] pt-5">
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-200"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-3">
          {hasProjectUrl ? (
            <>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Live Website for ${project.title} (opens in a new tab)`}
                  className="group/btn inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full border border-violet-400/35 bg-violet-600/20 px-4 py-2 text-xs font-medium text-violet-100 transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-violet-600/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d14]"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View source code for ${project.title} (opens in a new tab)`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              ) : null}
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
              <Clock className="h-3 w-3 text-violet-300" aria-hidden="true" />
              <span>Coming Soon</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative border-t border-white/[0.08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-violet-300 uppercase">
              Projects
            </p>
            <h2
              id="work-heading"
              className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-zinc-50 sm:text-4xl"
            >
              Selected Work
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-zinc-300">
            Websites built to showcase travel, cab, and rental services with
            clear navigation and booking enquiry flows.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
