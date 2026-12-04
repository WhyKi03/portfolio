import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/fr";
import type { Project } from "@/content/projects";

export default function ProjectCard({
  project,
  index,
  lang,
  t,
}: {
  project: Project;
  index: number;
  lang: Locale;
  t: Dictionary;
}) {
  const { code, demo } = project.links;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      className={`group relative flex min-h-72 flex-col overflow-hidden rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 hover:border-accent-bg hover:shadow-[0_20px_60px_-30px_var(--accent-bg)] lg:p-8 ${
        project.featured ? "border-transparent bg-tint md:col-span-2" : "border-line bg-card"
      }`}
    >
      {/* Grand numéro en filigrane */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-8 -right-2 select-none font-mono text-[9rem] font-bold leading-none text-accent-bg/[0.08] transition group-hover:text-accent-bg/20"
      >
        {number}
      </span>

      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted">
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
                className={`rounded-full px-3 py-1 font-mono text-xs ${project.featured ? "bg-background/70 text-tint-fg" : "border border-line"}`}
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
