import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/fr";
import type { Project } from "@/content/projects";

// Grand panneau de projet (défilement horizontal sur écran large)
export default function ProjectPanel({
  project,
  index,
  color,
  lang,
  t,
}: {
  project: Project;
  index: number;
  color: string;
  lang: Locale;
  t: Dictionary;
}) {
  const { code, demo } = project.links;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      data-tilt
      data-cursor
      style={{ "--card-c": color } as React.CSSProperties}
      className="fx-panel relative flex min-h-[26rem] w-full shrink-0 flex-col overflow-hidden rounded-[2rem] border border-line p-8 lg:h-[72svh] lg:w-[min(72vw,64rem)] lg:p-12"
    >
      <span
        aria-hidden
        className="fx-num pointer-events-none absolute -bottom-[0.18em] -right-[0.05em] select-none font-mono text-[clamp(10rem,24vw,22rem)] font-bold leading-none"
      >
        {number}
      </span>

      <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-muted">
        <span className="size-3 rounded-full" style={{ background: color, boxShadow: `0 0 24px 4px ${color}` }} aria-hidden />
        <span className="text-accent">{number}</span>
        <span>{project.meta[lang]}</span>
      </div>

      <h3 className="mt-10 text-5xl font-semibold tracking-tight lg:text-7xl">{project.title[lang]}</h3>
      <p className="relative mt-6 max-w-2xl text-lg leading-relaxed text-muted lg:text-xl">{project.description[lang]}</p>

      <div className="relative mt-auto pt-10">
        {project.tech.length > 0 && (
          <ul className="flex max-w-3xl flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech} className="rounded-full border border-line bg-background/60 px-3 py-1 font-mono text-xs backdrop-blur">
                {tech}
              </li>
            ))}
          </ul>
        )}
        {(code || demo) && (
          <div className="mt-6 flex gap-6 text-sm font-medium">
            {demo && (
              <a href={demo} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                {t.projects.demo} ↗
              </a>
            )}
            {code && (
              <a href={code} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                {t.projects.code} ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
