import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const base = site.basePath;
  return {
    name: `${site.productName} oleh ${site.parentBrand}`,
    short_name: site.productName,
    description: site.tagline,
    lang: "id",
    start_url: `${base}/`,
    scope: `${base}/`,
    display: "standalone",
    background_color: "#F7FBF9",
    theme_color: site.themeColor,
    icons: [
      { src: `${base}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${base}/icons/icon-512.png`, sizes: "512x512", type: "image/png" },
      { src: `${base}/icons/icon-maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
