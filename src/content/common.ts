import { site } from "@/config/site";

/** Teks UI global (header, footer, tombol, aria-label). */
export const common = {
  skipLink: "Langsung ke konten",
  homeLabel: `${site.productName}, kembali ke beranda`,
  cta: {
    consult: "Jadwalkan Konsultasi",
    whatsapp: "Tanya via WhatsApp",
    whatsappShort: "WhatsApp",
  },
  menu: {
    open: "Buka menu",
    close: "Tutup menu",
    title: "Menu",
    sheetNote: "Konsultasi awal 30 menit, gratis, tanpa komitmen.",
  },
  whatsappFloat: "Chat dengan kami via WhatsApp",
  footer: {
    tagline: "Layanan integrasi SIMRS dan SIMKlinik ke SATUSEHAT untuk rumah sakit dan klinik di Indonesia.",
    product: `Layanan dari ${site.parentBrand}`,
    navTitle: "Halaman",
    contactTitle: "Kontak",
    disclaimer: `${site.productName} adalah layanan ${site.parentBrand} dan bukan bagian dari Kementerian Kesehatan Republik Indonesia. SATUSEHAT adalah platform milik Kementerian Kesehatan RI.`,
    copyright: (year: number) => `© ${year} ${site.parentBrand}. Hak cipta dilindungi.`,
  },
} as const;
