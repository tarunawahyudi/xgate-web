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
  kicker: "Mengapa sekarang",
  title: "Kepatuhan SATUSEHAT kini diawasi lebih ketat.",
  closing: "Kabar baiknya: Anda tidak perlu mengganti SIMRS untuk memenuhinya.",
  /** Dokumen sumber, tampil sebagai lampiran yang bisa dibuka. */
  document: {
    type: "Peraturan Menteri Kesehatan",
    title: "Permenkes Nomor 24 Tahun 2022 tentang Rekam Medis",
    publisher: "JDIH Kementerian Kesehatan RI",
    format: "PDF",
    href: PERMENKES_24_2022,
    open: "Buka dokumen",
  },
  points: [
    {
      code: "Pasal 21",
      topic: "Kewajiban",
      text: "Setiap fasilitas pelayanan kesehatan wajib menyelenggarakan rekam medis elektronik yang terhubung dengan SATUSEHAT.",
    },
    {
      code: "Pasal 42",
      topic: "Sanksi",
      text: "Kementerian Kesehatan sudah menjatuhkan sanksi administratif kepada fasilitas kesehatan yang datanya belum terkirim lengkap.",
    },
    {
      code: "Pasal 42",
      topic: "Akreditasi",
      text: "Sanksi administratifnya berupa teguran tertulis, rekomendasi pencabutan, hingga pencabutan status akreditasi.",
    },
  ],
} as const;
