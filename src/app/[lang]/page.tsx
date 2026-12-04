import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Marquee from "@/components/Marquee";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import { projects } from "@/content/projects";
import { site, skills } from "@/content/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const pad = "px-6 md:px-10 xl:px-16";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  const contactLinks = [
    { label: "GitHub", href: site.links.github },
    { label: "LinkedIn", href: site.links.linkedin },
  ].filter((link) => link.href);

  const skillGroups = Object.keys(skills) as (keyof typeof skills)[];
  const allSkills = skillGroups.flatMap((group) => skills[group]);

  return (
    <>
      <Header lang={lang} t={t} />

      <main id="top" className="flex-1">
        {/* ── Accueil ─────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
          <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
          <div className={`relative flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-16 pt-16 pb-12 ${pad}`}>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-star opacity-70 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-star" />
              </span>
              {t.hero.eyebrow}
            </p>

            <div>
              <p className="font-mono text-sm text-muted">{t.hero.greeting}</p>
              <h1 className="-ml-[0.04em] mt-2 text-[clamp(4.5rem,21vw,26rem)] font-semibold leading-[0.8] tracking-[-0.065em]">
                {site.name}
                <span className="animate-blink ml-[0.04em] inline-block h-[0.72em] w-[0.09em] translate-y-[0.04em] bg-accent-bg align-baseline" aria-hidden />
              </h1>
            </div>

            <div className="grid grid-cols-12 gap-x-6 gap-y-8 border-t border-line pt-8">
              <div className="col-span-12 md:col-span-4">
                <p className="font-mono text-xs uppercase tracking-widest text-muted">{t.hero.roleLabel}</p>
                <p className="mt-3 text-xl font-medium lg:text-2xl">{t.hero.role}</p>
              </div>
              <div className="col-span-12 md:col-span-5">
                <p className="font-mono text-xs uppercase tracking-widest text-muted">{t.hero.pitchLabel}</p>
                <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{t.hero.pitch}</p>
              </div>
              <div className="col-span-12 flex flex-wrap items-end gap-3 md:col-span-3 md:justify-end">
                <a
                  href="#projects"
                  className="rounded-full bg-accent-bg px-6 py-3 text-sm font-semibold text-accent-fg shadow-[0_10px_30px_-10px_var(--accent-bg)] transition hover:brightness-110"
                >
                  {t.hero.ctaProjects} ↓
                </a>
                {site.links.cv ? (
                  <a href={site.links.cv} className="rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-foreground">
                    {t.hero.cv}
                  </a>
                ) : (
                  <a href="#contact" className="rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-foreground">
                    {t.hero.contact}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <Marquee items={allSkills} />

        {/* ── Projets (bento) ─────────────────────────────────── */}
        <Section id="projects" index={`01 — ${t.nav.projects}`} title={t.projects.title}>
          <div className="grid grid-flow-row-dense gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} lang={lang} t={t} />
            ))}
          </div>
        </Section>

        {/* ── À propos ────────────────────────────────────────── */}
        <Section id="about" index={`02 — ${t.nav.about}`} title={t.about.title}>
          <div className="max-w-5xl space-y-8">
            {t.about.paragraphs.map((paragraph, i) => (
              <p
                key={paragraph}
                className={i === 0 ? "text-3xl font-medium leading-tight tracking-tight lg:text-5xl" : "text-xl leading-relaxed text-muted lg:text-2xl"}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Section>

        {/* ── Compétences (grille à traits) ───────────────────── */}
        <Section id="skills" index={`03 — ${t.nav.skills}`} title={t.skills.title}>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group} className="bg-card p-6 transition hover:bg-tint lg:p-8">
                <h3 className="font-mono text-xs uppercase tracking-widest text-accent">{t.skills.groups[group]}</h3>
                <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-lg">
                  {skills[group].map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Contact ─────────────────────────────────────────── */}
        <section id="contact" className={`scroll-mt-16 border-t border-line py-24 lg:py-36 ${pad}`}>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">04 — {t.nav.contact}</p>
          <h2 className="text-gradient -ml-[0.03em] mt-6 pb-[0.08em] text-[clamp(3.5rem,13vw,16rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
            {t.contact.big}
          </h2>
          <div className="mt-12 grid grid-cols-12 gap-6 border-t border-line pt-8">
            <p className="col-span-12 text-lg text-muted md:col-span-6">{t.contact.text}</p>
            <ul className="col-span-12 flex flex-wrap gap-x-10 gap-y-4 md:col-span-6 md:justify-end">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-3xl font-medium tracking-tight underline decoration-accent decoration-2 underline-offset-8 transition hover:text-accent lg:text-4xl"
                  >
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className={`flex flex-col gap-3 border-t border-line py-8 font-mono text-xs uppercase tracking-widest text-muted md:flex-row md:items-center md:justify-between ${pad}`}>
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>{t.footer.selfHosted}</span>
        <a href="#top" className="transition hover:text-foreground">
          {t.footer.backToTop} ↑
        </a>
      </footer>
    </>
  );
}
