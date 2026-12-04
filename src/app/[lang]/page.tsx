import { notFound } from "next/navigation";
import Header from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/content/projects";
import { site, skills } from "@/content/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-6 text-2xl font-semibold tracking-tight">{children}</h2>;
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  const contactLinks = [
    { label: "GitHub", href: site.links.github },
    { label: "LinkedIn", href: site.links.linkedin },
  ].filter((link) => link.href);

  return (
    <>
      <Header lang={lang} t={t} />

      <main id="top" className="mx-auto w-full max-w-3xl flex-1 px-6">
        {/* Accueil */}
        <section className="py-24 sm:py-32">
          <p className="font-mono text-sm opacity-60">{t.hero.greeting}</p>
          <h1 className="mt-2 text-5xl font-bold tracking-tight sm:text-6xl">{site.name}</h1>
          <p className="mt-4 text-xl opacity-80">{t.hero.role}</p>
          <p className="mt-6 max-w-xl leading-relaxed opacity-70">{t.hero.pitch}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition hover:opacity-85"
            >
              {t.hero.ctaProjects}
            </a>
            {site.links.cv && (
              <a
                href={site.links.cv}
                className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-medium transition hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
              >
                {t.hero.cv}
              </a>
            )}
          </div>
        </section>

        {/* Projets */}
        <section id="projects" className="scroll-mt-20 py-16">
          <SectionTitle>{t.projects.title}</SectionTitle>
          <div className="grid gap-4">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} lang={lang} t={t} />
            ))}
          </div>
        </section>

        {/* À propos */}
        <section id="about" className="scroll-mt-20 py-16">
          <SectionTitle>{t.about.title}</SectionTitle>
          <div className="space-y-4 leading-relaxed opacity-80">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* Compétences */}
        <section id="skills" className="scroll-mt-20 py-16">
          <SectionTitle>{t.skills.title}</SectionTitle>
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-3">
            {(Object.keys(skills) as (keyof typeof skills)[]).map((group) => (
              <div key={group}>
                <h3 className="mb-3 text-sm font-medium uppercase tracking-wide opacity-60">
                  {t.skills.groups[group]}
                </h3>
                <ul className="space-y-1.5">
                  {skills[group].map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 py-16">
          <SectionTitle>{t.contact.title}</SectionTitle>
          <p className="leading-relaxed opacity-80">{t.contact.text}</p>
          {contactLinks.length > 0 && (
            <ul className="mt-4 flex gap-4 font-medium">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="mx-auto w-full max-w-3xl px-6 py-10 text-sm opacity-60">
        © {new Date().getFullYear()} {site.name} · {t.footer.selfHosted}
      </footer>
    </>
  );
}
