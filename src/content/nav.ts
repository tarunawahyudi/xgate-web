/** Tautan jangkar di header & footer. Setiap id harus ada di halaman utama (R-24). */
export const navLinks = [
  { id: "cara-kerja", label: "Cara Kerja" },
  { id: "manfaat", label: "Manfaat" },
  { id: "keamanan", label: "Keamanan" },
  { id: "faq", label: "FAQ" },
] as const;

export const legalLinks = [
  { href: "/kebijakan-privasi/", label: "Kebijakan Privasi" },
  { href: "/syarat-ketentuan/", label: "Syarat & Ketentuan" },
] as const;
