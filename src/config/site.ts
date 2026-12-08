/**
 * Satu-satunya sumber untuk nama produk, kontak, dan tautan.
 * Ganti nama produk, nomor WA, atau URL cukup di file ini.
 * Nilai bertanda TODO(isi) tercatat di TODO.md.
 */
export const site = {
  productName: "Simpul",
  parentBrand: "Naluris",
  tagline: "Integrasi SATUSEHAT tanpa ganti SIMRS",
  url: "https://naluris.com/simpul",
  /** Kosongkan ("") jika dideploy di root domain/subdomain. */
  basePath: "/simpul",
  locale: "id_ID",
  /** TODO(isi): format internasional tanpa "+", contoh 6281234567890 */
  whatsappNumber: "62XXXXXXXXXXX",
  whatsappMessage: "Halo, saya dari [nama RS/klinik]. Saya ingin cek kepatuhan SATUSEHAT.",
  email: "halo@naluris.com",
  /** TODO(isi): tautan Cal.com / Google Calendar booking (opsional) */
  calendarUrl: "",
  /** TODO(isi): endpoint form (Web3Forms/Formspree). Kosong = fallback WhatsApp */
  formEndpoint: "",
  /** TODO(isi): URL YouTube atau MP4. Kosong = demo interaktif mini */
  demoVideoUrl: "",
  founder: {
    name: "Taruna Wahyudi",
    role: "Pendiri & Lead Engineer",
    /** TODO(isi) */
    linkedin: "",
    /** TODO(foto asli founder): kosong = placeholder siluet bergaya brand */
    photo: "",
  },
  parentUrl: "https://naluris.com",
  /** TODO(isi): kode verifikasi Search Console & Bing Webmaster */
  googleSiteVerification: "",
  bingSiteVerification: "",
  themeColor: "#059669",
} as const;

export type Site = typeof site;
