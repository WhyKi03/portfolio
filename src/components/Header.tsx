import Link from "next/link";
import { otherLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/fr";
import { site } from "@/content/site";

export default function Header({ lang, t }: { lang: Locale; t: Dictionary }) {
  const sections = ["projects", "about", "skills", "contact"] as const;

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background/75 backdrop-blur-md">
      <nav className="flex items-center justify-between gap-6 px-6 py-4 md:px-10 xl:px-16">
        <a href="#top" className="flex items-center gap-2 font-mono text-sm font-medium">
          <span className="inline-block size-2.5 rounded-sm bg-accent-bg" aria-hidden />
          {site.name}
        </a>
        <ul className="hidden items-center gap-8 font-mono text-xs uppercase tracking-widest md:flex">
          {sections.map((id, i) => (
            <li key={id}>
              <a href={`#${id}`} className="text-muted transition hover:text-foreground">
                <span className="text-accent">0{i + 1}</span> {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>
        <Link
          href={`/${otherLocale(lang)}/`}
          hrefLang={otherLocale(lang)}
          aria-label={t.languageSwitch.ariaLabel}
          className="rounded-full border border-line px-4 py-1.5 font-mono text-xs uppercase tracking-widest transition hover:border-foreground"
        >
          {otherLocale(lang)}
        </Link>
      </nav>
    </header>
  );
}
