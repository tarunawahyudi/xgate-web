import { site } from "@/config/site";
import { faq } from "@/content/faq";

/** URL absolut di bawah URL kanonik (site.url sudah memuat basePath). */
export function absoluteUrl(path = "/"): string {
  const base = site.url.replace(/\/$/, "");
  return `${base}${path === "/" ? "/" : path}`;
}

/**
 * Next menggabungkan metadata secara dangkal: halaman yang mengisi `openGraph`
 * sendiri kehilangan gambar OG dari root. Sebarkan objek ini agar tetap ada.
 */
export const ogImage = {
  images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, type: "image/png" }],
};

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.parentUrl}/#organization`,
    name: site.parentBrand,
    url: site.parentUrl,
    logo: absoluteUrl("/icons/icon-512.png"),
    email: site.email,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        availableLanguage: ["id"],
        areaServed: "ID",
      },
    ],
  };
}

export function serviceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl("/")}#service`,
    name: `${site.productName}: ${site.tagline}`,
    serviceType: "Integrasi SIMRS ke Platform SATUSEHAT",
    category: "Integrasi data kesehatan",
    description:
      "Solusi integrasi SATUSEHAT untuk rumah sakit dan klinik: XGATE Gateway dipasang pada SIMRS yang sudah dipakai, mengirim data otomatis dan lengkap, dengan dashboard kepatuhan, implementasi, dan pemeliharaan bulanan oleh Naluris.",
    url: absoluteUrl("/"),
    areaServed: { "@type": "Country", name: "Indonesia" },
    audience: { "@type": "Audience", audienceType: "Rumah sakit, klinik, dan laboratorium" },
    provider: { "@id": `${site.parentUrl}/#organization` },
    inLanguage: "id",
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Beranda", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

/** Sisipkan JSON-LD (escape "<" agar aman di dalam <script>). */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
