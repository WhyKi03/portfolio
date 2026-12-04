import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/fr";
import type { Project } from "@/content/projects";

export default function ProjectCard({
  project,
  lang,
  t,
}: {
  project: Project;
  lang: Locale;
  t: Dictionary;
}) {
  const { code, demo } = project.links;

  return (
    <article className="rounded-2xl border border-black/10 p-6 transition hover:border-black/25 dark:border-white/10 dark:hover:border-white/25">
      <h3 className="text-lg font-semibold">{project.title[lang]}</h3>
      <p className="mt-2 leading-relaxed opacity-80">{project.description[lang]}</p>
      {project.tech.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-black/5 px-3 py-1 font-mono text-xs dark:bg-white/10"
            >
              {tech}
            </li>
          ))}
        </ul>
      )}
      {(code || demo) && (
        <div className="mt-4 flex gap-4 text-sm font-medium">
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              {t.projects.demo} ↗
            </a>
          )}
          {code && (
            <a href={code} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              {t.projects.code} ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}
