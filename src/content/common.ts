import { site } from "@/config/site";

/** Teks UI global (header, footer, tombol, aria-label). */
export const common = {
  skipLink: "Langsung ke konten",
  byParent: `oleh ${site.parentBrand}`,
  homeLabel: `${site.productName}, kembali ke beranda`,
  cta: {
    demo: "Jadwalkan Demo",
    demoFree: "Jadwalkan Demo Gratis",
    whatsapp: "Tanya via WhatsApp",
    whatsappShort: "WhatsApp",
    whatsappChat: "Chat via WhatsApp",
  },
  menu: {
    open: "Buka menu",
    close: "Tutup menu",
    title: "Menu",
    sheetNote: "Cek kepatuhan gratis, 30 menit, tanpa komitmen.",
  },
  whatsappFloat: "Chat dengan kami via WhatsApp",
  footer: {
    product: `Sebuah produk ${site.parentBrand}`,
    navTitle: "Halaman",
    contactTitle: "Kontak",
    noteLabel: "CATATAN",
    disclaimer: `${site.productName} adalah produk ${site.parentBrand} dan bukan bagian dari Kementerian Kesehatan Republik Indonesia. SATUSEHAT adalah platform milik Kementerian Kesehatan RI.`,
    copyright: (year: number) => `© ${year} ${site.parentBrand}. Hak cipta dilindungi.`,
  },
} as const;
