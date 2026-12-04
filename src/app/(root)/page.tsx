import type { Metadata } from "next";
import Link from "next/link";
import LanguageRedirect from "./LanguageRedirect";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  alternates: { languages: { fr: "/fr/", en: "/en/", "x-default": "/" } },
};

// Sans JavaScript (ou pour les robots), on affiche simplement les deux liens
export default function Page() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "4rem 1.5rem", textAlign: "center" }}>
      <LanguageRedirect />
      <p>
        <Link href="/fr/">Français</Link> · <Link href="/en/">English</Link>
      </p>
    </main>
  );
}
