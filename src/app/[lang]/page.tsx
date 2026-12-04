import { notFound } from "next/navigation";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import HorizontalScroller from "@/components/HorizontalScroller";
import Marquee from "@/components/Marquee";
import PointerFX from "@/components/PointerFX";
import ProjectPanel from "@/components/ProjectPanel";
import ScrollWords from "@/components/ScrollWords";
import ShaderBackground from "@/components/ShaderBackground";
import { projects } from "@/content/projects";
import { site, skills } from "@/content/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const pad = "px-6 md:px-10 xl:px-16";

// Couleurs qui tournent : projets, lettres du nom, compétences
const palette = ["var(--c-petrol)", "var(--c-amber)", "var(--c-violet)", "var(--c-coral)", "var(--c-cyan)"];

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-widest text-accent">{children}</p>;
}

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
  const [aboutLead, ...aboutRest] = t.about.paragraphs;

  return (
    <>
      {/* Effets globaux */}
      <div className="intro font-mono text-sm uppercase tracking-[0.4em]" aria-hidden>
        <span>{site.name}</span>
      </div>
      <div className="scroll-progress" aria-hidden />
      <Cursor />
      <PointerFX />
      <Header lang={lang} t={t} />

      <main id="top" className="flex-1">
        {/* ── Accueil : shader WebGL + nom géant ─────────────── */}
        <section className="relative isolate overflow-hidden">
          <div className="hero-fallback absolute inset-0 -z-10" aria-hidden />
          <ShaderBackground className="absolute inset-0 -z-10" />
          <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />

          <div className={`flex min-h-[calc(100svh-4rem)] flex-col justify-between gap-12 pt-14 pb-10 ${pad}`}>
            <p className="fade-up flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-c-amber opacity-70 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-c-amber" />
              </span>
              {t.hero.eyebrow}
            </p>

            <div>
              <p className="fade-up font-mono text-sm">{t.hero.greeting}</p>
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
              </h1>
            </div>

            {/* Panneau en verre dépoli : lisible quel que soit le fond */}
            <div className="fade-up grid grid-cols-12 gap-x-6 gap-y-6 rounded-[1.75rem] border border-white/20 bg-background/55 p-6 backdrop-blur-xl lg:p-8 dark:border-white/10">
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
                  data-magnetic
                  className="rounded-full bg-accent-bg px-6 py-3 text-sm font-semibold text-accent-fg shadow-[0_12px_32px_-10px_var(--accent-bg)]"
                >
                  {t.hero.ctaProjects} ↓
                </a>
                <a
                  href={site.links.cv || "#contact"}
                  data-magnetic
                  className="rounded-full border border-line bg-background/60 px-6 py-3 text-sm font-medium"
                >
                  {site.links.cv ? t.hero.cv : t.hero.contact}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Deux bandes croisées ─────────────────────────────── */}
        <div className="relative overflow-hidden py-16" aria-label={t.skills.title}>
          <div className="relative z-10 -rotate-2 scale-110 bg-accent-bg text-accent-fg shadow-[0_20px_50px_-20px_var(--accent-bg)]">
            <Marquee items={allSkills} separatorClass="text-c-amber" />
          </div>
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 rotate-2 scale-110 bg-c-amber text-ink" aria-hidden>
            <Marquee items={t.tape} reverse separatorClass="text-ink/40" />
          </div>
        </div>

        {/* ── Projets : défilement horizontal ──────────────────── */}
        <section id="projects" className="scroll-mt-16 py-16 lg:py-0">
          <HorizontalScroller>
            {/* Panneau d'intro */}
            <div className="flex w-full shrink-0 flex-col justify-center lg:w-[min(38vw,34rem)]">
              <Label>01 — {t.nav.projects}</Label>
              <h2 className="mt-4 text-6xl font-semibold tracking-tight lg:text-8xl">{t.projects.title}</h2>
              <p className="mt-6 max-w-md text-lg text-muted">{t.projects.intro}</p>
              <p className="mt-10 hidden items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted lg:flex">
                {t.projects.scrollHint}
                <span className="inline-block animate-pulse text-accent motion-reduce:animate-none">→</span>
              </p>
            </div>
            {projects.map((project, i) => (
              <ProjectPanel
                key={project.slug}
                project={project}
                index={i}
                color={palette[i % palette.length]}
                lang={lang}
                t={t}
              />
            ))}
            <div className="hidden w-[10vw] shrink-0 lg:block" aria-hidden />
          </HorizontalScroller>
        </section>

        {/* ── À propos : mots qui s'allument ───────────────────── */}
        <section id="about" className={`scroll-mt-16 border-t border-line py-28 lg:py-40 ${pad}`}>
          <Label>02 — {t.nav.about}</Label>
          <ScrollWords
            text={aboutLead}
            className="mt-10 max-w-[22ch] text-[clamp(2.25rem,6vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] lg:max-w-[26ch]"
          />
          {aboutRest.map((paragraph) => (
            <p key={paragraph} className="reveal mt-12 max-w-3xl text-xl leading-relaxed text-muted lg:ml-[33%] lg:text-2xl">
              {paragraph}
            </p>
          ))}
        </section>

        {/* ── Compétences : liste géante, remplissage au survol ── */}
        <section id="skills" className="scroll-mt-16 border-t border-line pt-28 lg:pt-36">
          <div className={pad}>
            <Label>03 — {t.nav.skills}</Label>
            <h2 className="mt-4 text-6xl font-semibold tracking-tight lg:text-8xl">{t.skills.title}</h2>
          </div>
          <ul className="mt-14 border-t border-line">
            {skillGroups.map((group, i) => (
              <li
                key={group}
                className="reveal group relative overflow-hidden border-b border-line"
                style={{ "--gc": palette[i % palette.length] } as React.CSSProperties}
              >
                <div
                  aria-hidden
                  className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--gc)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-y-100"
                />
                <div className={`relative grid grid-cols-12 items-baseline gap-x-6 gap-y-3 py-7 transition-colors duration-300 group-hover:text-ink lg:py-9 ${pad}`}>
                  <span className="col-span-12 flex items-center gap-3 font-mono text-xs uppercase tracking-widest md:col-span-3">
                    <span className="size-2 rounded-full bg-[var(--gc)] transition group-hover:bg-ink" aria-hidden />
                    {t.skills.groups[group]}
                  </span>
                  <span className="col-span-12 text-2xl font-medium tracking-tight md:col-span-9 lg:text-4xl">
                    {skills[group].join("  ·  ")}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Contact ─────────────────────────────────────────── */}
        <section id="contact" className={`scroll-mt-16 py-28 lg:py-40 ${pad}`}>
          <Label>04 — {t.nav.contact}</Label>
          <h2 className="text-gradient-anim reveal -ml-[0.03em] mt-6 pb-[0.08em] text-[clamp(3.5rem,14vw,17rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
            {t.contact.big}
          </h2>
          <div className="mt-14 grid grid-cols-12 items-center gap-8">
            <p className="col-span-12 max-w-xl text-xl text-muted md:col-span-6">{t.contact.text}</p>
            <ul className="col-span-12 flex flex-wrap gap-5 md:col-span-6 md:justify-end">
              {contactLinks.map((link, i) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    className="flex size-40 items-center justify-center rounded-full text-center text-xl font-semibold text-ink lg:size-48 lg:text-2xl"
                    style={{
                      background: palette[i % palette.length],
                      boxShadow: `0 30px 70px -30px ${palette[i % palette.length]}`,
                    }}
                  >
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* ── Pied de page : nom géant en contour ────────────────── */}
      <footer className="overflow-hidden border-t border-line">
        <p
          aria-hidden
          className="text-outline select-none whitespace-nowrap px-4 pt-10 text-center text-[clamp(5rem,23vw,30rem)] font-semibold leading-[0.8] tracking-[-0.06em]"
        >
          {site.name}
        </p>
        <div className={`flex flex-col gap-3 py-8 font-mono text-xs uppercase tracking-widest text-muted md:flex-row md:items-center md:justify-between ${pad}`}>
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>{t.footer.selfHosted}</span>
          <a href="#top" className="transition hover:text-foreground">
            {t.footer.backToTop} ↑
          </a>
        </div>
      </footer>
    </>
  );
}
