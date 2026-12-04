import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Marquee from "@/components/Marquee";
import PointerFX from "@/components/PointerFX";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import { projects } from "@/content/projects";
import { site, skills } from "@/content/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const pad = "px-6 md:px-10 xl:px-16";

// Couleurs qui tournent : projets, lettres du nom, sections
const palette = ["var(--c-petrol)", "var(--c-amber)", "var(--c-coral)", "var(--c-violet)", "var(--c-cyan)"];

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
      <div className="scroll-progress" aria-hidden />
      <PointerFX />
      <Header lang={lang} t={t} />

      <main id="top" className="flex-1">
        {/* ── Accueil ─────────────────────────────────────────── */}
        <section data-spotlight className="relative overflow-hidden">
          {/* Aurore + halo souris + quadrillage */}
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="aurora-blob drift-a -right-[10vw] -top-[15vh] size-[45vw] bg-c-petrol" />
            <div className="aurora-blob drift-b right-[25vw] top-[20vh] size-[28vw] bg-c-violet" />
            <div className="aurora-blob drift-c -bottom-[20vh] -left-[10vw] size-[38vw] bg-c-amber" />
            <div className="aurora-blob drift-a bottom-[5vh] right-[5vw] size-[24vw] bg-c-coral" />
          </div>
          <div className="spotlight pointer-events-none absolute inset-0" aria-hidden />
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
              <h1
                aria-label={site.name}
                className="-ml-[0.04em] mt-2 text-[clamp(4.5rem,21vw,26rem)] font-semibold leading-[0.8] tracking-[-0.065em]"
              >
                {[...site.name].map((char, i) => (
                  <span
                    key={i}
                    aria-hidden
                    className="letter"
                    style={{ "--i": i, "--hc": palette[i % palette.length] } as React.CSSProperties}
                  >
                    {char}
                  </span>
                ))}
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

        {/* Deux bandes croisées */}
        <div className="relative overflow-hidden py-14" aria-label={t.skills.title}>
          <div className="relative z-10 -rotate-2 scale-110 bg-accent-bg text-accent-fg shadow-[0_20px_50px_-20px_var(--accent-bg)]">
            <Marquee items={allSkills} />
          </div>
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 rotate-2 scale-110 bg-c-amber text-[var(--tape-amber-fg)]" aria-hidden>
            <Marquee items={t.tape} reverse separatorClass="text-[var(--tape-amber-fg)]/50" />
          </div>
        </div>

        {/* ── Projets (bento) ─────────────────────────────────── */}
        <Section id="projects" index={`01 — ${t.nav.projects}`} title={t.projects.title} color={palette[0]}>
          <div className="grid grid-flow-row-dense gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i}
                color={palette[i % palette.length]}
                lang={lang}
                t={t}
              />
            ))}
          </div>
        </Section>

        {/* ── À propos ────────────────────────────────────────── */}
        <Section id="about" index={`02 — ${t.nav.about}`} title={t.about.title} color={palette[1]}>
          <div className="reveal max-w-5xl space-y-8">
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
        <Section id="skills" index={`03 — ${t.nav.skills}`} title={t.skills.title} color={palette[2]}>
          <div className="reveal grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group, i) => (
              <div
                key={group}
                className="group bg-card p-6 transition duration-300 hover:bg-[color-mix(in_srgb,var(--gc)_10%,var(--card))] lg:p-8"
                style={{ "--gc": palette[i % palette.length] } as React.CSSProperties}
              >
                <h3 className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent">
                  <span className="size-2 rounded-full transition group-hover:scale-150" style={{ background: "var(--gc)" }} aria-hidden />
                  {t.skills.groups[group]}
                </h3>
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
          <h2 className="text-gradient-anim reveal -ml-[0.03em] mt-6 pb-[0.08em] text-[clamp(3.5rem,13vw,16rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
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
