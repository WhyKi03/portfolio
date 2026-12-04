// Infos générales du site. Un lien vide ("") n'est pas affiché.
export const site = {
  name: "WhyRoX", // à remplacer par ton nom si tu veux
  url: "https://whyrox.net",
  links: {
    github: "https://github.com/WhyKi03",
    linkedin: "", // ex. "https://www.linkedin.com/in/<ton-profil>"
    cv: "", // ex. "/cv.pdf" (mettre le fichier dans public/)
  },
};

// Compétences affichées par groupe (les titres des groupes sont traduits dans src/i18n).
// Base : technos retrouvées dans plusieurs projets de ~/Developer (déc. 2026). À ajuster.
export const skills = {
  front: ["React", "React Native", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Material UI", "Vite"],
  back: ["Java", "Spring Boot", "C# / .NET", "Spring Security / JWT", "Node.js", "Express", "GraphQL (Apollo)", "REST / OpenAPI"],
  data: ["PostgreSQL", "Prisma", "JPA / Hibernate", "Supabase"],
  infra: ["Docker", "Docker Compose", "Nginx", "Caddy", "Linux", "Proxmox", "Cloudflare", "Git"],
  quality: ["Vitest", "Playwright", "JUnit", "Zod"],
  other: ["C (sockets, IPC)", "Rust", "Python (scikit-learn)"],
};
