import Link from "next/link";
import { otherLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/fr";
import { site } from "@/content/site";

export default function Header({ lang, t }: { lang: Locale; t: Dictionary }) {
  const sections = ["projects", "about", "skills", "contact"] as const;

  return (
    <header className="sticky top-0 z-10 border-b border-black/5 bg-background/80 backdrop-blur dark:border-white/10">
      <nav className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="font-semibold tracking-tight">
          {site.name}
        </a>
        <div className="flex items-center gap-5 text-sm">
          <ul className="hidden gap-5 sm:flex">
            {sections.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="opacity-70 transition hover:opacity-100">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href={`/${otherLocale(lang)}/`}
            hrefLang={otherLocale(lang)}
            aria-label={t.languageSwitch.ariaLabel}
            className="rounded-full border border-black/10 px-3 py-1 transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          >
            {t.languageSwitch.label}
          </Link>
        </div>
      </nav>
    </header>
  );
}
