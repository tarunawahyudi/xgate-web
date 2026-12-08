import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * Crawler hanya membaca /robots.txt di root domain. Dengan basePath, file ini
 * disajikan di root lewat rewrite di vercel.ts, jadi path aturan harus lengkap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: [`${site.basePath}/terima-kasih/`] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
