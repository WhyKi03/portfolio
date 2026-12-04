import type { Locale } from "@/i18n/config";

export type Project = {
  slug: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  /** Étiquette courte affichée en haut de la carte (type · année) */
  meta: Record<Locale, string>;
  /** Carte mise en avant (2 colonnes) */
  featured?: boolean;
  tech: string[];
  links: { code?: string; demo?: string };
};

// Ajoute / modifie tes projets ici. Les liens absents ne sont pas affichés.
// Les dépôts privés n'ont pas de lien "Code" : en ajouter un si tu les rends publics.
export const projects: Project[] = [
  {
    slug: "whykit",
    meta: { fr: "Perso · 2026", en: "Personal · 2026" },
    featured: true,
    title: { fr: "WhyKit", en: "WhyKit" },
    description: {
      fr: "Mon app d'outils perso, pensée pour le téléphone : ma journée, mes dépenses partagées entre amis et mes sessions de focus réunies sur un tableau de bord « Today ». Bilingue FR/EN, avec une CI complète et des tests navigateur qui incluent un audit d'accessibilité (WCAG 2.2 AA) de chaque écran.",
      en: "My personal tools app, built phone-first: my day, money shared with friends and my focus sessions on a single “Today” dashboard. Bilingual EN/FR, with full CI and browser tests that include an accessibility audit (WCAG 2.2 AA) of every screen.",
    },
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "shadcn/ui", "Web Push", "Vitest", "Playwright", "Vercel"],
    links: {},
  },
  {
    slug: "homelab",
    meta: { fr: "Perso · 2026", en: "Personal · 2026" },
    featured: true,
    title: { fr: "Homelab", en: "Homelab" },
    description: {
      fr: "Mon serveur perso à la maison : virtualisation, une VM Docker pour mes apps, DNS filtrant pour tout le réseau, reverse proxy avec HTTPS automatique, tunnel Cloudflare et monitoring. Ce portfolio tourne dessus.",
      en: "My personal home server: virtualization, a Docker VM for my apps, network-wide filtering DNS, reverse proxy with automatic HTTPS, Cloudflare Tunnel and monitoring. This portfolio runs on it.",
    },
    tech: ["Proxmox", "Docker", "Caddy", "Cloudflare Tunnel", "Linux"],
    links: {},
  },
  {
    slug: "stage-flyx",
    meta: { fr: "Stage · 2026", en: "Internship · 2026" },
    title: { fr: "Stage chez Flyx", en: "Internship at Flyx" },
    // Volontairement général : vérifier que l'entreprise est d'accord avant publication
    description: {
      fr: "Stage (2026) au sein d'une équipe produit : développement sur une plateforme web et mobile, entre un back-end C# / .NET et des front-ends React et React Native.",
      en: "Internship (2026) in a product team: development on a web and mobile platform, spanning a C# / .NET back-end and React and React Native front-ends.",
    },
    tech: ["C#", ".NET", "React", "React Native", "TypeScript"],
    links: {},
  },
  {
    slug: "ey-track",
    meta: { fr: "Perso · 2025", en: "Personal · 2025" },
    title: { fr: "EY-Track", en: "EY-Track" },
    // À vérifier : "suivi d'objectifs" déduit du code (objectifs liés aux utilisateurs)
    description: {
      fr: "Application web de suivi d'objectifs : API REST Spring Boot sécurisée par JWT et front React avec Material UI, sur PostgreSQL. Le tout conteneurisé avec Docker Compose derrière Nginx, avec des tests de bout en bout Playwright.",
      en: "Goal-tracking web app: a Spring Boot REST API secured with JWT and a React front-end with Material UI, on PostgreSQL. Fully containerized with Docker Compose behind Nginx, with Playwright end-to-end tests.",
    },
    tech: ["Java", "Spring Boot", "Spring Security", "React", "Material UI", "PostgreSQL", "Docker", "Nginx", "Playwright"],
    links: {},
  },
  {
    slug: "pas-cman",
    meta: { fr: "Équipe de 5 · 2025", en: "Team of 5 · 2025" },
    title: { fr: "Pas-Cman", en: "Pas-Cman" },
    // À vérifier : répartition C / Rust
    description: {
      fr: "Projet d'équipe (5 personnes) : un jeu multijoueur inspiré de Pac-Man. Serveur et clients en C sous Linux (sockets, processus, IPC) et rendu du jeu en Rust avec une architecture ECS.",
      en: "Team project (5 people): a multiplayer game inspired by Pac-Man. Server and clients written in C on Linux (sockets, processes, IPC), with the game rendered in Rust using an ECS architecture.",
    },
    tech: ["C", "Linux", "Sockets / IPC", "Rust", "Legion (ECS)", "bracket-lib"],
    links: {},
  },
  {
    slug: "whyrox-blog",
    meta: { fr: "Perso · en cours", en: "Personal · in progress" },
    title: { fr: "Blog (en cours)", en: "Blog (in progress)" },
    description: {
      fr: "Mon blog perso, en cours de construction, entièrement en Java : Spring Boot côté serveur et Vaadin pour l'interface, avec des tests d'architecture ArchUnit.",
      en: "My personal blog, work in progress, built entirely in Java: Spring Boot on the server and Vaadin for the UI, with ArchUnit architecture tests.",
    },
    tech: ["Java", "Spring Boot", "Vaadin", "H2", "ArchUnit"],
    links: {},
  },
  {
    slug: "discord-bots",
    meta: { fr: "Perso", en: "Personal" },
    title: { fr: "Bots Discord", en: "Discord bots" },
    // À compléter : ce que font tes bots, avec quelles technos
    description: {
      fr: "Bots Discord pour mes serveurs. Description à compléter.",
      en: "Discord bots for my servers. Description to be completed.",
    },
    tech: [],
    links: {},
  },
];
