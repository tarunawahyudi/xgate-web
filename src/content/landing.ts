import { site } from "@/config/site";
import type { IconName } from "@/components/brand/Icon3D";
import type { ImageName } from "@/content/images.generated";

/**
 * Copy halaman utama. Ubah teks di sini, bukan di komponen.
 * Acuan: docs/XGATE-BRIEF.md. XGATE adalah satu LAYANAN integrasi. Jangan sebut "XGATE Gateway" (istilah internal),
 * berdiri sendiri tanpa brand induk. Pakai "kami" untuk penyedia, bukan "Tim XGATE".
 * Tidak ada angka statistik: belum ada data pelanggan yang bisa dirujuk (R-17).
 */

export const hero = {
  titleLead: "Solusi Integrasi ",
  titleAccent: "SATUSEHAT",
  titleTail: " tanpa ganti sistem yang sudah ada",
  subtitle: `${site.productName} adalah sistem integrasi antara SIMRS atau SIMKlinik Anda dengan SATUSEHAT, sehingga data terkirim otomatis tanpa proses manual.`,
  ctaPrimary: "Jadwalkan Konsultasi",
  ctaSecondary: `Lihat isi solusi ${site.productName}`,
  photoAlt: "Gedung rumah sakit berfasad kaca dengan pepohonan di depan lobi",
  commitments: [
    {
      icon: "link" as IconName,
      title: "Tanpa input dobel",
      text: "Data terkirim otomatis, staf tidak perlu kirim manual.",
    },
    {
      icon: "clipboard" as IconName,
      title: "Lengkap, bukan sebagian",
      text: "Seluruh data pelayanan terkirim ke SATUSEHAT.",
    },
    {
      icon: "hospital" as IconName,
      title: "Pelayanan tetap berjalan",
      text: "Dipasang tanpa mengganggu operasional faskes.",
    },
    {
      icon: "monitor" as IconName,
      title: "Kepatuhan terpantau",
      text: "Dashboard untuk monitoring kepatuhan data.",
    },
  ],
} as const;

export const positioning = {
  kicker: `Apa itu ${site.productName}`,
  title: "Layanan sistem integrasi dari implementasi hingga pemeliharaan.",
  text: `${site.productName} merupakan sistem integrasi antara SIMRS atau SIMKlinik Anda dengan SATUSEHAT dengan cara yang paling efektif dan efisien tanpa harus mengubah SIMRS Anda.`,
  photoAlt: "Dokter perempuan berjas putih berdiri di taman rumah sakit",
  compare: {
    columns: [`Tanpa ${site.productName}`, `Solusi ${site.productName}`],
    rows: [
      ["Staf mengetik ulang data", "Terkirim otomatis dari SIMRS"],
      ["Data terkirim sebagian", "Seluruh data terkirim lengkap"],
      ["Tidak tahu data mana yang gagal", "Daftar data belum lengkap beserta alasannya"],
      ["Repot menyiapkan bukti kepatuhan", "Laporan kepatuhan setiap bulan"],
      [
        "SIMRS harus diperbarui setiap kali API SATUSEHAT berubah",
        "Pembaruan API ditangani XGATE, tanpa mengubah SIMRS dan tanpa perlu mempelajari API-nya",
      ],
      ["Tim IT memasang dan merawat integrasi sendiri", "Dipasang dan dipelihara, tim IT tidak terbebani"],
    ],
  },
} as const;

/** Section "Untuk siapa": pembaca harus menemukan jenis faskesnya sendiri dalam sekali lihat. */
export const audience = {
  kicker: "Untuk siapa",
  title: "Untuk faskes yang sudah punya sistem, tapi datanya belum lengkap di SATUSEHAT.",
  groups: [
    {
      label: "Rumah sakit",
      items: [
        { icon: "hospital" as IconName, name: "Rumah sakit swasta" },
        { icon: "civic" as IconName, name: "RSUD" },
      ],
    },
    {
      label: "Klinik",
      items: [
        { icon: "clinic" as IconName, name: "Klinik utama" },
        { icon: "kit" as IconName, name: "Klinik pratama" },
      ],
    },
    {
      label: "Laboratorium",
      items: [{ icon: "flask" as IconName, name: "Laboratorium" }],
    },
  ],
  simrs: {
    label: "Apa pun kondisi SIMRS-nya",
    /** Dirangkai jadi: "Bisa untuk SIMRS lama, buatan sendiri, maupun vendor yang sudah tidak aktif." */
    lead: "Bisa untuk",
    conditions: ["SIMRS lama", "buatan sendiri", "vendor yang sudah tidak aktif"],
  },
} as const;

/** Section "Masalah": pembaca mengenali kondisinya sendiri. Ikon harus benda yang langsung dikenali. */
export const problems = {
  kicker: "Masalah",
  title: "Apakah ini terjadi di faskes Anda?",
  closing: `Jika satu saja terasa familiar, itulah yang diselesaikan ${site.productName}.`,
  items: [
    {
      icon: "docAlert" as IconName,
      photo: "problem-incomplete" as ImageName,
      photoAlt: "Petugas berjas putih memeriksa data di dua monitor komputer",
      title: "Sudah terhubung, tapi data yang terkirim belum lengkap",
      text: "Bridging sudah berjalan, tapi faskes tetap berisiko kena teguran.",
    },
    {
      icon: "keyboard" as IconName,
      photo: "problem-retype" as ImageName,
      photoAlt: "Tangan petugas mengetik di keyboard, stetoskop di atas meja",
      title: "Staf mengetik ulang data ke aplikasi lain",
      text: "Pekerjaan dobel setiap hari, dan rawan salah ketik.",
    },
    {
      icon: "search" as IconName,
      photo: "problem-unknown" as ImageName,
      photoAlt: "Dua petugas berjas putih menelusuri data di layar komputer",
      title: "Tidak tahu data mana yang gagal terkirim dan kenapa",
      text: "Kekurangannya baru ketahuan saat ada pemeriksaan.",
    },
    {
      icon: "hourglass" as IconName,
      photo: "problem-vendor" as ImageName,
      photoAlt: "Petugas memegang kepala dengan cemas di depan laptop",
      title: "Vendor SIMRS lambat atau sudah tidak aktif",
      text: "Tidak ada yang menyesuaikan sistem saat aturan SATUSEHAT berubah.",
    },
  ],
} as const;

export const flow = {
  kicker: `Cara Kerja`,
  title: "Membaca, mapping, mengirim. Otomatis setiap hari.",
  nodes: [
    {
      icon: "hospital" as IconName,
      name: "Fasilitas Anda",
      detail: "SIMRS atau SIMKlinik yang sudah dipakai",
      points: ["Tidak diubah", "Hanya dibaca"],
    },
    {
      icon: "link" as IconName,
      name: `${site.productName}`,
      detail: "Layanan integrasi SATUSEHAT",
      points: ["Mapping data ke kode standar", "Dashboard kepatuhan"],
    },
    {
      icon: "shield" as IconName,
      name: "SATUSEHAT",
      /** Simbol resmi SATUSEHAT (dipotong dari logo milik Kemenkes RI), menggantikan ikon 3D. */
      logo: { src: "/images/satusehat-symbol.png", width: 73, height: 73 },
      detail: "Platform Kementerian Kesehatan RI",
      points: ["Satu-satunya tujuan kiriman"],
    },
  ],
  /** Label di garis penghubung diagram: faskes → XGATE, lalu XGATE → SATUSEHAT. */
  links: ["Hanya dibaca", "Dikirim otomatis"],
  coverageLabel: "Data yang ikut terkirim",
  coverage: ["Rawat jalan", "IGD", "Rawat inap", "Farmasi dan obat", "Laboratorium", "Dan yang lainnya"],
  simrsNote:
    "Bisa dipasang pada SIMRS dari vendor, SIMRS buatan sendiri, maupun SIMRS yang vendornya sudah tidak aktif.",
} as const;

export const processSteps = {
  kicker: "Tahapan kerja sama",
  title: "Dari pemasangan pertama sampai data terkirim lengkap setiap hari.",
  steps: [
    {
      title: "Cek kepatuhan",
      text: "Melihat bersama posisi kepatuhan SATUSEHAT fasilitas Anda saat ini.",
    },
    {
      title: "Audit sistem dan data",
      text: "Laporan kondisi, celah, dan rekomendasi.",
    },
    {
      title: "Implementasi",
      text: "Pemasangan, mapping data, uji coba, go-live bertahap, dan pelatihan.",
    },
    {
      title: "Pemeliharaan",
      text: "Pembaruan sistem, penanganan gangguan, dan laporan kepatuhan bulanan.",
    },
  ],
} as const;

export const security = {
  kicker: "Perlindungan data pasien",
  title: "Data pasien terlindungi dari SIMRS sampai SATUSEHAT.",
  /** Jalur data di panel kiri: dari database utama sampai SATUSEHAT. */
  path: {
    label: "Jalur data pasien",
    nodes: [
      { kind: "db", name: "Database utama SIMRS", detail: "Dipakai pelayanan, tidak disentuh" },
      { kind: "replica", name: "Database replika", detail: "Salinan yang dibaca XGATE" },
      { kind: "xgate", name: site.productName, detail: "Membaca dan memproses data" },
      { kind: "satusehat", name: "SATUSEHAT", detail: "Satu-satunya tujuan data" },
    ],
    links: ["Disalin otomatis", "Hanya dibaca, tercatat", "Dikirim lewat jalur aman"],
  },
  points: [
    {
      icon: "lock" as IconName,
      title: "Hanya membaca dari replika",
      text: "Data dibaca dari salinan database SIMRS, bukan database utama, jadi SIMRS tetap aman dan lancar.",
    },
    {
      icon: "server" as IconName,
      title: "Satu tujuan: SATUSEHAT",
      text: "Data pasien hanya diproses untuk dikirim ke SATUSEHAT, tidak dipakai untuk keperluan lain.",
    },
    {
      icon: "shield" as IconName,
      title: "Akses aman dan tercatat",
      text: "Akses ke database SIMRS melalui jalur aman, dan setiap akses tercatat.",
    },
    {
      icon: "document" as IconName,
      title: "Perjanjian sesuai UU PDP",
      text: "Faskes tetap menjadi pengendali data. Hak dan kewajiban kedua pihak ditulis sejak awal.",
    },
  ],
} as const;

export const contact = {
  kicker: "Cek kepatuhan gratis",
  title: "Ketahui posisi kepatuhan SATUSEHAT fasilitas Anda dalam 30 menit.",
  subtitle:
    "Tanpa biaya dan tanpa komitmen. Anda mendapat gambaran jelas: apa yang sudah aman, apa yang tertinggal, dan langkah perbaikannya.",
  outcomes: ["Apa yang sudah aman", "Apa yang masih tertinggal", "Langkah perbaikannya"],
  quick: {
    whatsapp: "Chat via WhatsApp",
    calendar: "Pilih jadwal sendiri",
    email: "Atau kirim email ke",
  },
  form: {
    heading: "Formulir konsultasi",
    fields: {
      name: { label: "Nama", placeholder: "Nama lengkap", autoComplete: "name" },
      role: { label: "Jabatan", placeholder: "Contoh: Direktur", autoComplete: "organization-title" },
      facility: { label: "Nama RS atau klinik", placeholder: "Contoh: RS Sehat Sentosa", autoComplete: "organization" },
      city: { label: "Kota", placeholder: "Contoh: Semarang", autoComplete: "address-level2" },
      whatsapp: { label: "Nomor WhatsApp", placeholder: "08xx xxxx xxxx", autoComplete: "tel" },
      simrs: { label: "SIMRS yang dipakai", placeholder: "Pilih SIMRS", autoComplete: "off" },
    },
    simrsOptions: [
      "SIMRS Khanza",
      "SIMRS GOS (Kemenkes)",
      "Buatan sendiri (tim internal)",
      "Dari vendor, masih aktif",
      "Dari vendor, sudah tidak aktif",
      "Lainnya",
      "Belum punya SIMRS",
      "Belum tahu",
    ],
    optional: "opsional",
    submit: "Jadwalkan Konsultasi",
    submitting: "Mengirim…",
    note: "Kami menghubungi Anda dalam 1 hari kerja.",
    privacyLead: "Dengan mengirim, Anda menyetujui",
    privacyLink: "kebijakan privasi",
    errors: {
      required: "Bagian ini wajib diisi.",
      whatsapp: "Masukkan nomor WhatsApp yang valid, contoh 0812 3456 7890.",
      tooFast: "Mohon tunggu sebentar, lalu kirim lagi.",
      tooLong: "Isian terlalu panjang, maksimal 120 karakter.",
      invalid: "Ada isian yang belum sesuai. Periksa lagi, lalu kirim ulang.",
      captcha: "Verifikasi keamanan tidak berhasil. Tunggu verifikasi baru di atas tombol, lalu kirim lagi.",
      captchaPending: "Selesaikan verifikasi keamanan di atas tombol, lalu kirim lagi.",
      captchaUnavailable: `Verifikasi keamanan gagal dimuat. Muat ulang halaman, atau kirim email ke ${site.email}.`,
      network: `Formulir gagal terkirim. Coba lagi, atau kirim email ke ${site.email}.`,
      summary: "Ada isian yang perlu diperbaiki.",
    },
  },
} as const;
