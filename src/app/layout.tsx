import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { BeatObserver } from "@/components/brand/BeatObserver";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { site } from "@/config/site";
import { common } from "@/content/common";
import "@/styles/globals.css";

/*
 * Plus Jakarta Sans: dirancang di Indonesia, karakter lokal untuk judul & isi.
 * Instrument Serif italic: aksen manusiawi 1–2 kata per judul.
 * JetBrains Mono: angka & kode klinis (ICD-10, persentase, nomor registrasi).
 * Hanya font judul/isi yang di-preload (SPEC 5.2).
 */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
  preload: false,
  variable: "--font-instrument",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Integrasi SATUSEHAT Tanpa Ganti SIMRS | ${site.productName}`,
    template: `%s | ${site.productName} oleh ${site.parentBrand}`,
  },
  description:
    "Kirim data SIMRS rumah sakit dan klinik ke SATUSEHAT secara otomatis, termasuk IGD dan rawat inap. Tanpa ganti SIMRS. Cek kepatuhan gratis.",
  applicationName: site.productName,
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body>
        <a
          href="#konten"
          className="fixed top-3 left-3 z-50 -translate-y-24 rounded-[12px] bg-green-900 px-4 py-3 font-bold text-white transition-transform focus:translate-y-0"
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
        <BeatObserver />
      </body>
    </html>
  );
}
