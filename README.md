# Portfolio

Bilingual (FR / EN) portfolio built with Next.js, exported as a **static site** and self-hosted on my homelab.

## Development

```bash
npm install
npm run dev     # http://localhost:3000 (redirects to /fr/ or /en/)
npm run lint
npm run build   # generates the static site in out/
```

## Where to edit what

| What | File |
|---|---|
| Name, links (GitHub, LinkedIn, CV), skills | `src/content/site.ts` |
| Projects (title, FR/EN description, tech, links) | `src/content/projects.ts` |
| FR / EN UI strings | `src/i18n/fr.ts`, `src/i18n/en.ts` |
| Layout | `src/app/[lang]/page.tsx`, `src/components/` |

`en.ts` is typed against `fr.ts`: if a translation is missing, TypeScript reports it.

## Static export constraints

`output: "export"` in `next.config.ts`: no API routes, Server Actions, middleware/proxy,
or server-side image optimization (`images.unoptimized`). See
`node_modules/next/dist/docs/app/guides/static-exports.md`.
