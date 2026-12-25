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
    tagline:
      "Solusi integrasi SATUSEHAT untuk rumah sakit, klinik, dan laboratorium, tanpa ganti SIMRS yang sudah dipakai.",
    product: `Solusi dari ${site.parentBrand}`,
    contactTitle: "Hubungi kami",
    whatsappLabel: "WhatsApp",
    emailLabel: "Email",
    addressLabel: "Alamat",
    copyright: (year: number) => `© ${year} ${site.parentBrand}. Hak cipta dilindungi.`,
  },
} as const;
