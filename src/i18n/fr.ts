const fr = {
  meta: {
    title: "WhyRoX · Développeur web",
    description:
      "Portfolio de WhyRoX, développeur React / Next.js et Java. Projets, compétences et contact.",
  },
  nav: {
    projects: "Projets",
    about: "À propos",
    skills: "Compétences",
    contact: "Contact",
  },
  languageSwitch: { label: "English", ariaLabel: "Switch to English" },
  hero: {
    eyebrow: "Portfolio · Développeur web",
    roleLabel: "Ce que je fais",
    pitchLabel: "En bref",
    greeting: "Salut, moi c'est",
    role: "Développeur React / Next.js & Java",
    pitch:
      "J'aime construire des applications web soignées, du front-end jusqu'au serveur qui les héberge.",
    ctaProjects: "Voir mes projets",
    cv: "Télécharger mon CV",
    contact: "Me contacter",
  },
  projects: {
    title: "Projets",
    intro: "Une sélection de ce que j'ai construit, seul ou en équipe.",
    scrollHint: "Continue à défiler",
    code: "Code",
    demo: "Démo",
  },
  about: {
    title: "À propos",
    // À personnaliser : qui tu es, ce que tu aimes, ce que tu cherches
    paragraphs: [
      "Je suis développeur, principalement en React / Next.js côté front et en Java côté back.",
      "En dehors des projets, je m'occupe de mon homelab : un serveur à la maison où j'héberge mes apps, ce site compris.",
    ],
  },
  skills: {
    title: "Compétences",
    groups: {
      front: "Front-end",
      back: "Back-end",
      data: "Bases de données",
      infra: "Infra & DevOps",
      quality: "Tests & qualité",
      other: "Autres langages",
    },
  },
  contact: {
    title: "Contact",
    big: "Parlons-en.",
    text: "Une question, une opportunité ou juste envie d'échanger ? Retrouve-moi ici :",
  },
  tape: ["Concevoir", "Coder", "Tester", "Livrer", "Auto-héberger", "Recommencer"],
  footer: {
    selfHosted: "Auto-hébergé sur mon homelab.",
    backToTop: "Retour en haut",
  },
};

export type Dictionary = typeof fr;
export default fr;
