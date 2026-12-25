import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Analytics } from "@/components/layout/Analytics";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { site } from "@/config/site";
import { common } from "@/content/common";
import { JsonLd, absoluteUrl, organizationJsonLd } from "@/lib/seo";
import "@/styles/globals.css";

/*
 * Plus Jakarta Sans: satu-satunya keluarga huruf. Dirancang di Jakarta, geometris dan tegas,
 * sejalan dengan wordmark XGATE dan mockup acuan. Tanpa serif dan tanpa monospace.
 */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

const title = `Solusi Integrasi SATUSEHAT tanpa Ganti SIMRS | ${site.productName}`;
const description =
  "XGATE adalah solusi integrasi SATUSEHAT dari Naluris. Data dari SIMRS yang sudah dipakai terkirim otomatis dan lengkap, tanpa ganti SIMRS dan tanpa input dobel, dengan dashboard kepatuhan. Cek kepatuhan gratis.";

export const metadata: Metadata = {
  // Dengan garis miring akhir agar URL relatif (mis. OG image) tetap di bawah basePath.
  metadataBase: new URL(`${site.url}/`),
  title: { default: title, template: `%s | ${site.productName}` },
  description,
  applicationName: site.productName,
  authors: [{ name: site.parentBrand, url: site.parentUrl }],
  keywords: [
    "integrasi SATUSEHAT",
    "bridging SATUSEHAT",
    "integrasi SIMRS SATUSEHAT",
    "rekam medis elektronik SATUSEHAT",
    "vendor integrasi SATUSEHAT",
    "integrasi SATUSEHAT rumah sakit",
    "integrasi SATUSEHAT klinik",
    "kepatuhan SATUSEHAT",
    "XGATE",
  ],
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: absoluteUrl("/"),
    siteName: `${site.productName} oleh ${site.parentBrand}`,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  verification: {
    google: site.googleSiteVerification || undefined,
    other: site.bingSiteVerification ? { "msvalidate.01": site.bingSiteVerification } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>
        <a
          href="#konten"
          className="fixed top-3 left-3 z-50 -translate-y-24 rounded-[12px] bg-navy-900 px-4 py-3 font-bold text-white transition-transform focus:translate-y-0"
        >
          {common.skipLink}
        </a>
        <Header />
        <main id="konten" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <WhatsAppFloat />
        <Analytics />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
