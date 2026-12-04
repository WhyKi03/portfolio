# Portfolio

Portfolio bilingue (FR / EN) en Next.js, exporté en **site statique** et auto-hébergé sur mon homelab.

## Développer

```bash
npm install
npm run dev     # http://localhost:3000 (redirige vers /fr/ ou /en/)
npm run lint
npm run build   # génère le site statique dans out/
```

## Où modifier quoi

| Quoi | Fichier |
|---|---|
| Nom, liens (GitHub, LinkedIn, CV), compétences | `src/content/site.ts` |
| Projets (titre, description FR/EN, technos, liens) | `src/content/projects.ts` |
| Textes de l'interface FR / EN | `src/i18n/fr.ts`, `src/i18n/en.ts` |
| Mise en page | `src/app/[lang]/page.tsx`, `src/components/` |

`en.ts` est typé sur `fr.ts` : si une traduction manque, TypeScript le signale.

## Contraintes du mode statique

`output: "export"` dans `next.config.ts` : pas de routes API, Server Actions, middleware/proxy,
ni d'optimisation d'images côté serveur (`images.unoptimized`). Voir
`node_modules/next/dist/docs/app/guides/static-exports.md`.
