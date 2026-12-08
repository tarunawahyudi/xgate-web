import type { NextConfig } from "next";
import { site } from "./src/config/site";

const isDev = process.env.NODE_ENV !== "production";

const nextConfig: NextConfig = {
  // Seluruh halaman pre-render saat build. Form dikirim ke layanan pihak
  // ketiga (lihat src/lib/form.ts), jadi tidak butuh server.
  output: "export",
  basePath: site.basePath || undefined,
  trailingSlash: true,
  // Halaman `*.dev.tsx` (mis. /_dev/ui) hanya dikenali saat `next dev`,
  // sehingga tidak pernah ikut ke build produksi.
  pageExtensions: isDev ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],
  images: {
    // Gambar sudah dioptimalkan saat build oleh scripts/optimize-images.mjs
    // (AVIF + WebP, beberapa lebar). Static export tidak punya image server.
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: site.basePath,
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
