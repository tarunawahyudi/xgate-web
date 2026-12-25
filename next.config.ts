import type { NextConfig } from "next";
import { site } from "./src/config/site";

const isDev = process.env.NODE_ENV !== "production";

const nextConfig: NextConfig = {
  // Semua halaman pre-render saat build. Satu-satunya kode server adalah
  // src/app/api/kontak/route.ts, tempat rahasia Resend dan Turnstile dipakai.
  basePath: site.basePath || undefined,
  trailingSlash: true,
  // Halaman `*.dev.tsx` (mis. /_dev/ui) hanya dikenali saat `next dev`,
  // sehingga tidak pernah ikut ke build produksi.
  pageExtensions: isDev ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],
  images: {
    // Gambar sudah dioptimalkan saat build oleh scripts/optimize-images.mjs
    // (AVIF + WebP, beberapa lebar).
    unoptimized: true,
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
