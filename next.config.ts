import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Pour tester sur téléphone (même Wi-Fi) pendant le développement : on autorise l'adresse
  // du Mac sur le réseau local. Sans effet sur le site en ligne. Si l'adresse change, la mettre à jour ici.
  allowedDevOrigins: ["192.168.1.22"],
  images: {
    // Les images du studio sont converties en AVIF (ou WebP) : bien plus légères que le PNG d'origine
    formats: ["image/avif", "image/webp"],
    // Qualité 90 pour le studio : l'image reste nette (75 = réglage par défaut des autres images)
    qualities: [75, 90],
  },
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
