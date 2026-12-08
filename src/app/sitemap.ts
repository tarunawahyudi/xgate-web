import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/kebijakan-privasi/"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: absoluteUrl("/syarat-ketentuan/"), lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
