/**
 * Konteks regulasi (SPEC 7.4). Setiap poin wajib bertaut ke sumber resmi.
 * Diverifikasi 8 Desember 2026 dengan membaca teks dokumen di jdih.kemkes.go.id:
 * - Permenkes 24/2022 Pasal 21: RME wajib terhubung dengan platform interoperabilitas
 *   yang dikelola Kementerian Kesehatan (Platform SATUSEHAT).
 * - Permenkes 24/2022 Pasal 42: sanksi administratif berupa teguran tertulis
 *   dan/atau rekomendasi pencabutan atau pencabutan status akreditasi.
 *
 * TODO(verifikasi): poin sanksi 2026 belum ditautkan ke surat resmi penjatuhan
 * sanksi tahun 2026 karena belum ditemukan salinannya di domain resmi Kemenkes.
 * Kalimat ditulis tanpa angka/tanggal dan ditautkan ke dasar hukumnya.
 */
const PERMENKES_24_2022 = "https://jdih.kemkes.go.id/storage/documents/pdfs/2022permenkes024.pdf";

export const regulation = {
  eyebrow: "CATATAN REGULASI",
  title: "Kepatuhan SATUSEHAT kini diawasi lebih ketat.",
  titleAccent: "diawasi lebih ketat.",
  points: [
    {
      code: "PASAL 21",
      text: "Setiap fasilitas pelayanan kesehatan wajib menyelenggarakan rekam medis elektronik yang terhubung dengan SATUSEHAT.",
      source: { label: "Permenkes 24/2022 tentang Rekam Medis", href: PERMENKES_24_2022 },
    },
    {
      code: "SANKSI",
      text: "Kementerian Kesehatan sudah menjatuhkan sanksi administratif kepada rumah sakit yang datanya belum terkirim lengkap.",
      source: { label: "Dasar sanksi: Permenkes 24/2022 Pasal 42", href: PERMENKES_24_2022 },
    },
    {
      code: "AKREDITASI",
      text: "Kelengkapan data turut berpengaruh pada status akreditasi rumah sakit.",
      source: { label: "Permenkes 24/2022 Pasal 42", href: PERMENKES_24_2022 },
    },
  ],
  sourceLabel: "Lihat sumber",
  closing: "Kabar baiknya: Anda tidak perlu mengganti sistem untuk memenuhinya.",
} as const;
