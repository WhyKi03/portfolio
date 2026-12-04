import type { Dictionary } from "./fr";

const en: Dictionary = {
  meta: {
    title: "WhyRoX · Web developer",
    description:
      "Portfolio of WhyRoX, React / Next.js and Java developer. Projects, skills and contact.",
  },
  nav: {
    projects: "Projects",
    about: "About",
    skills: "Skills",
    contact: "Contact",
  },
  languageSwitch: { label: "Français", ariaLabel: "Passer en français" },
  hero: {
    eyebrow: "Portfolio · Web developer",
    roleLabel: "What I do",
    pitchLabel: "In short",
    greeting: "Hi, I'm",
    role: "React / Next.js & Java developer",
    pitch:
      "I enjoy building polished web apps, from the front-end all the way to the server that hosts them.",
    ctaProjects: "See my projects",
    cv: "Download my resume",
    contact: "Get in touch",
  },
  projects: {
    title: "Projects",
    intro: "A selection of things I've built, solo or as a team.",
    scrollHint: "Keep scrolling",
    code: "Code",
    demo: "Demo",
  },
  about: {
    title: "About",
    // To customise: who you are, what you like, what you're looking for
    paragraphs: [
      "I'm a developer, mostly working with React / Next.js on the front-end and Java on the back-end.",
      "Outside of projects, I run my homelab: a server at home where I host my apps, including this website.",
    ],
  },
  skills: {
    title: "Skills",
    groups: {
      front: "Front-end",
      back: "Back-end",
      data: "Databases",
      infra: "Infra & DevOps",
      quality: "Testing & quality",
      other: "Other languages",
    },
  },
  contact: {
    title: "Contact",
    big: "Let's talk.",
    text: "A question, an opportunity or just want to chat? Find me here:",
  },
  tape: ["Design", "Build", "Test", "Ship", "Self-host", "Repeat"],
  footer: {
    selfHosted: "Self-hosted on my homelab.",
    backToTop: "Back to top",
  },
};

export default en;
