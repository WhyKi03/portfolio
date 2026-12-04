import type { Locale } from "@/i18n/config";

export type Project = {
  slug: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  tech: string[];
  links: { code?: string; demo?: string };
};

// Ajoute / modifie tes projets ici. Les liens absents ne sont pas affichés.
export const projects: Project[] = [
  {
    slug: "homelab",
    title: { fr: "Homelab", en: "Homelab" },
    description: {
      fr: "Mon serveur perso à la maison : virtualisation, une VM Docker pour mes apps, DNS filtrant pour tout le réseau, reverse proxy avec HTTPS automatique, tunnel Cloudflare et monitoring. Ce portfolio tourne dessus.",
      en: "My personal home server: virtualization, a Docker VM for my apps, network-wide filtering DNS, reverse proxy with automatic HTTPS, Cloudflare Tunnel and monitoring. This portfolio runs on it.",
    },
    tech: ["Proxmox", "Docker", "Caddy", "Cloudflare Tunnel", "Linux"],
    links: {},
  },
  {
    slug: "whykit",
    title: { fr: "WhyKit", en: "WhyKit" },
    // À compléter : le problème, ce que fait l'app, ce que tu as appris
    description: {
      fr: "Application web Next.js avec notifications push (Web Push) et base de données Supabase, testée avec Vitest et Playwright. Description à compléter.",
      en: "Next.js web app with push notifications (Web Push) and a Supabase database, tested with Vitest and Playwright. Description to be completed.",
    },
    tech: ["Next.js", "TypeScript", "Supabase", "Web Push", "Tailwind CSS", "shadcn/ui", "Zod", "Vitest", "Playwright"],
    links: {},
  },
  {
    slug: "discord-bots",
    title: { fr: "Bots Discord", en: "Discord bots" },
    // À compléter : ce que font tes bots, pour quels serveurs
    description: {
      fr: "Bots Discord pour mes serveurs. Description à compléter.",
      en: "Discord bots for my servers. Description to be completed.",
    },
    tech: [], // à compléter
    links: {},
  },
];
