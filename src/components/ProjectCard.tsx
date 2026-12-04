import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/fr";
import type { Project } from "@/content/projects";

export default function ProjectCard({
  project,
  index,
  color,
  lang,
  t,
}: {
  project: Project;
  index: number;
  /** Couleur de la carte (ex. "var(--c-coral)") */
  color: string;
  lang: Locale;
  t: Dictionary;
}) {
  const { code, demo } = project.links;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      data-tilt
      data-featured={project.featured || undefined}
      style={{ "--card-c": color } as React.CSSProperties}
      className={`fx-card reveal group relative flex min-h-72 flex-col overflow-hidden rounded-3xl border p-6 lg:p-8 ${
        project.featured ? "border-transparent md:col-span-2" : "border-line"
      }`}
    >
      {/* Pastille de couleur du projet */}
      <span
        aria-hidden
        className="absolute right-6 top-6 size-2.5 rounded-full lg:right-8 lg:top-8"
        style={{ background: color, boxShadow: `0 0 18px 2px ${color}` }}
      />
      {/* Grand numéro en filigrane */}
      <span
        aria-hidden
        className="fx-num pointer-events-none absolute -bottom-8 -right-2 select-none font-mono text-[9rem] font-bold leading-none"
      >
        {number}
      </span>

      <div className="flex items-center gap-4 pr-8 font-mono text-xs uppercase tracking-widest text-muted">
        <span className="text-accent">{number}</span>
        <span>{project.meta[lang]}</span>
      </div>

      <h3
        className={`mt-8 font-semibold tracking-tight ${project.featured ? "text-4xl lg:text-5xl" : "text-2xl lg:text-3xl"}`}
      >
        {project.title[lang]}
      </h3>
      <p className={`mt-4 leading-relaxed text-muted ${project.featured ? "max-w-2xl text-lg" : ""}`}>
        {project.description[lang]}
      </p>

      <div className="mt-auto pt-8">
        {project.tech.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className={`rounded-full px-3 py-1 font-mono text-xs ${project.featured ? "bg-background/70" : "border border-line bg-background/40"}`}
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
        {(code || demo) && (
          <div className="mt-5 flex gap-5 text-sm font-medium">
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
