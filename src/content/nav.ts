import { site } from "@/config/site";

/** Tautan jangkar di header. Setiap id harus ada di halaman utama (R-24). */
export const navLinks = [
  { id: "mengapa", label: "Solusi" },
  { id: "cara-kerja", label: "Cara Kerja" },
  { id: "keamanan", label: "Keamanan" },
  { id: "faq", label: "FAQ" },
] as const;

/** Kolom navigasi footer. Hapus tautannya bila section terkait dilepas dari halaman utama. */
export const footerNav = [
  {
    id: "solusi",
    title: "Solusi",
    links: [
      { id: "mengapa", label: `Apa itu ${site.productName}` },
      { id: "untuk-siapa", label: "Untuk Siapa" },
      { id: "masalah", label: "Masalah Faskes" },
      { id: "cara-kerja", label: "Cara Kerja" },
    ],
  },
  {
    id: "informasi",
    title: "Informasi",
    links: [
      { id: "tahapan", label: "Tahapan" },
      { id: "regulasi", label: "Regulasi" },
      { id: "keamanan", label: "Keamanan Data" },
      { id: "faq", label: "FAQ" },
    ],
  },
] as const;

export const legalLinks = [
  { href: "/kebijakan-privasi/", label: "Kebijakan Privasi" },
  { href: "/syarat-ketentuan/", label: "Syarat & Ketentuan" },
] as const;
