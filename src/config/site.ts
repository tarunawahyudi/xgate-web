/**
 * Satu-satunya sumber untuk nama produk, kontak, dan tautan.
 * Ganti nama produk, nomor WA, atau URL cukup di file ini.
 * Nilai bertanda TODO(isi) tercatat di TODO.md.
 */
export const site = {
  productName: "Simpul",
  parentBrand: "Naluris",
  tagline: "Integrasi SATUSEHAT tanpa ganti SIMRS",
  /** URL kanonik produksi. Bisa ditimpa env NEXT_PUBLIC_SITE_URL (mis. untuk preview Vercel). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://naluris.com/simpul",
  /**
   * Subpath deploy. Isi "" (lewat env NEXT_PUBLIC_BASE_PATH="") jika dideploy
   * di root domain/subdomain. Default "/simpul" untuk naluris.com/simpul.
   */
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "/simpul",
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
  /** Jumlah slot Program Mitra Perintis yang sudah terisi (0–3). Perbarui saat ada mitra. */
  pioneerSlotsFilled: 0,
  /** TODO(isi): kode verifikasi Search Console & Bing Webmaster */
  googleSiteVerification: "",
  bingSiteVerification: "",
  themeColor: "#059669",
  /**
   * Analitik ramah privasi, dimuat setelah interaksi pertama.
   * provider: "" (mati) | "plausible" | "umami".
   * TODO(isi): plausible → domain (mis. "naluris.com"); umami → scriptSrc + websiteId.
   */
  analytics: {
    provider: "" as "" | "plausible" | "umami",
    domain: "",
    scriptSrc: "",
    websiteId: "",
  },
  /** TODO(isi): access key Web3Forms (publik, aman di klien). Dipakai bila formEndpoint = Web3Forms. */
  formAccessKey: "",
} as const;

export type Site = typeof site;
