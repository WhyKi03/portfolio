import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100 % statique : `next build` génère le dossier `out/` (HTML/CSS/JS),
  // servi ensuite par un simple serveur web sur le homelab.
  output: "export",
  // /fr -> out/fr/index.html : plus simple à servir par n'importe quel serveur
  trailingSlash: true,
  // Pas de serveur d'optimisation d'images en statique
  images: { unoptimized: true },
  // Note : cacheComponents et partialPrefetching ne sont pas supportés
  // avec output: "export" (voir node_modules/next/dist/docs/app/guides/static-exports.md)
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
