import { routes, type VercelConfig } from "@vercel/config/v1";
import { site } from "./src/config/site.ts";

/**
 * Konfigurasi Vercel. Halaman statis dari Next.js, ditambah satu fungsi untuk /api/kontak.
 * - Default: deploy di root domain (xgate.id).
 * - NEXT_PUBLIC_BASE_PATH diisi (mis. "/xgate"): root domain dialihkan ke subpath itu.
 */
const basePath = site.basePath;

// Origin skrip analitik yang diizinkan CSP, mengikuti pilihan di site.analytics.
const analyticsOrigin =
  site.analytics.provider === "plausible"
    ? "https://plausible.io"
    : site.analytics.provider === "umami" && site.analytics.scriptSrc
      ? new URL(site.analytics.scriptSrc).origin
      : "";

const turnstileOrigin = "https://challenges.cloudflare.com";

const csp = [
  "default-src 'self'",
  // Next.js menyisipkan skrip inline untuk hidrasi; analitik opsional.
  `script-src 'self' 'unsafe-inline' ${turnstileOrigin} ${analyticsOrigin}`.trim(),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' ${analyticsOrigin}`.trim(),
  `frame-src ${turnstileOrigin} https://www.youtube-nocookie.com`,
  "media-src 'self' https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const config: VercelConfig = {
  framework: "nextjs",
  buildCommand: "npm run build",
  trailingSlash: true,
  regions: ["sin1"],
  redirects: basePath ? [{ source: "/", destination: `${basePath}/`, permanent: false }] : [],
  // Crawler mencari robots.txt di root domain. Berlaku bila proyek ini memegang
  // root domain; jika root domain milik situs lain, salin isinya ke sana (lihat README).
  rewrites: basePath ? [{ source: "/robots.txt", destination: `${basePath}/robots.txt` }] : [],
  headers: [
    routes.header("/(.*)", [
      { key: "Content-Security-Policy", value: csp },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
    ]),
    // File OG tanpa ekstensi: tegaskan tipenya (nosniff aktif).
    routes.header(`${basePath}/opengraph-image`, [{ key: "Content-Type", value: "image/png" }]),
    routes.cacheControl(`${basePath}/images/(.*)`, { public: true, maxAge: "30 days" }),
  ],
};
export default config;
