import { site } from "@/config/site";
import type { IconName } from "@/components/brand/Icon3D";

/**
 * Copy halaman utama. Ubah teks di sini, bukan di komponen.
 * Posisi: XGATE adalah LAYANAN integrasi (dikerjakan dan dijaga tim), bukan aplikasi yang dijual putus.
 * Tidak ada angka statistik: belum ada data pelanggan yang bisa dirujuk (R-17).
 */

export const hero = {
  titleLead: "Integrasi SIMRS ke ",
  titleAccent: "SATUSEHAT",
  titleTail: ", kami kerjakan sampai tuntas.",
  subtitle: `${site.productName} adalah layanan integrasi untuk rumah sakit dan klinik. Tim kami memetakan data SIMRS Anda, menghubungkannya ke SATUSEHAT, lalu menjaga kirimannya setiap hari. Anda tidak membeli aplikasi lalu dibiarkan mengurus sendiri.`,
  ctaPrimary: "Jadwalkan Konsultasi",
  ctaSecondary: "Lihat ruang lingkup layanan",
  photoAlt: "Gedung pusat layanan medis modern berfasad kaca di bawah langit biru",
  flow: {
    label: "Alur data yang kami tangani",
    from: "SIMRS / SIMKlinik",
    via: site.productName,
    to: "SATUSEHAT",
  },
  commitments: [
    {
      icon: "hospital" as IconName,
      title: "SIMRS tetap dipakai",
      text: "Tidak ganti sistem, staf tidak perlu belajar ulang.",
    },
    {
      icon: "server" as IconName,
      title: "Data tetap di server Anda",
      text: "Konektor dipasang di jaringan rumah sakit, akses baca saja.",
    },
    {
      icon: "team" as IconName,
      title: "Dikerjakan tim kami",
      text: "Pemetaan kode, uji coba, dan go-live kami yang tangani.",
    },
    {
      icon: "monitor" as IconName,
      title: "Dijaga setiap hari",
      text: "Data yang tertahan dilaporkan lengkap dengan penyebabnya.",
    },
  ],
} as const;

export const positioning = {
  kicker: "Layanan, bukan lisensi",
  title: "Yang Anda dapat adalah tim yang bertanggung jawab, bukan sekadar perangkat lunak.",
  text: "Integrasi SATUSEHAT jarang gagal di koneksi. Ia gagal setelahnya: kode diagnosis yang tidak cocok, IGD yang tidak ikut terkirim, aturan yang berubah, dan tidak ada yang memantau. Karena itu kami menjualnya sebagai layanan yang dijaga, bukan aplikasi yang diserahkan.",
  photoAlt: "Dokter perempuan berjas putih berdiri di taman rumah sakit",
  compare: {
    columns: ["Membeli aplikasi integrasi", `Layanan ${site.productName}`],
    rows: [
      ["Anda menerima aplikasi, tim IT Anda yang memasang.", "Tim kami memasang dan menghubungkan di server Anda."],
      [
        "Pemetaan kode diagnosis, obat, dan lab dikerjakan sendiri.",
        "Pemetaan kode kami kerjakan dan kami uji bersama tim Anda.",
      ],
      ["Data gagal kirim baru ketahuan saat ada teguran.", "Data tertahan dilaporkan setiap hari beserta penyebabnya."],
      ["Aturan SATUSEHAT berubah, Anda menunggu pembaruan.", "Perubahan aturan kami pantau dan sesuaikan."],
      ["Kontak hanya lewat tiket dukungan.", "Satu penanggung jawab yang mengenal sistem Anda."],
    ],
  },
} as const;

export const services = {
  kicker: "Ruang lingkup layanan",
  title: "Dari audit pertama sampai data terkirim setiap hari.",
  text: "Layanan dibagi dua tahap. Tahap pertama membuat integrasi berjalan. Tahap kedua menjaganya tetap lengkap.",
  phases: [
    {
      label: "Tahap 1",
      name: "Implementasi",
      note: "Sekali jalan, 8 sampai 10 minggu",
      tone: "blue" as const,
      deliverablesLabel: "Yang Anda terima di akhir tahap ini",
      deliverables: [
        "Laporan audit tertulis",
        "Tabel pemetaan kode yang disetujui tim Anda",
        "Berita acara go-live per layanan",
      ],
      items: [
        {
          icon: "clipboard" as IconName,
          title: "Audit sistem dan data",
          text: "Kami memeriksa SIMRS, struktur database, dan kualitas data, lalu memberi laporan tertulis apa yang siap dan apa yang perlu dibenahi.",
        },
        {
          icon: "link" as IconName,
          title: "Pemetaan dan integrasi",
          text: "Diagnosis ke ICD-10, obat ke KFA, hasil lab ke LOINC. Rawat jalan, IGD, rawat inap, farmasi, dan laboratorium dihubungkan ke SATUSEHAT.",
        },
        {
          icon: "calendar" as IconName,
          title: "Uji coba dan go-live bertahap",
          text: "Dijalankan per layanan, diuji bersama petugas Anda, supaya pelayanan pasien tidak terganggu.",
        },
      ],
    },
    {
      label: "Tahap 2",
      name: "Pendampingan bulanan",
      note: "Berkelanjutan, selama kerja sama berjalan",
      tone: "violet" as const,
      items: [
        {
          icon: "monitor" as IconName,
          title: "Pemantauan kiriman harian",
          text: "Setiap kiriman ke SATUSEHAT diperiksa. Yang gagal karena sistem kami perbaiki tanpa menunggu laporan.",
        },
        {
          icon: "document" as IconName,
          title: "Daftar data tertahan",
          text: "Data yang belum lengkap di SIMRS, misalnya NIK pasien kosong, dikirim ke petugas Anda dalam daftar yang jelas.",
        },
        {
          icon: "refresh" as IconName,
          title: "Penyesuaian saat aturan berubah",
          text: "Ketika Kementerian Kesehatan memperbarui spesifikasi, kami yang menyesuaikan konektor.",
        },
        {
          icon: "headset" as IconName,
          title: "Laporan dan penanggung jawab",
          text: "Laporan kepatuhan bulanan untuk pimpinan, dan satu kontak yang bisa dihubungi langsung.",
        },
      ],
    },
  ],
  photoAlt: "Petugas rumah sakit berpakaian bedah bekerja di depan beberapa monitor di ruang kontrol",
  photoCaption: "Petugas Anda tetap bekerja di SIMRS seperti biasa. Kirimannya kami yang jaga.",
} as const;

export const flow = {
  kicker: "Cara kerja",
  title: "Satu jalur data, dari SIMRS Anda ke SATUSEHAT.",
  nodes: [
    {
      icon: "hospital" as IconName,
      name: "Fasilitas Anda",
      detail: "SIMRS atau SIMKlinik yang sudah dipakai",
      points: ["Tidak diubah", "Hanya dibaca"],
    },
    {
      icon: "link" as IconName,
      name: site.productName,
      detail: "Konektor di server Anda, dijaga tim kami",
      points: ["Pemetaan kode", "Kirim ulang otomatis", "Pemantauan harian"],
    },
    {
      icon: "shield" as IconName,
      name: "SATUSEHAT",
      detail: "Platform Kementerian Kesehatan RI",
      points: ["Satu-satunya tujuan kiriman"],
    },
  ],
  coverageLabel: "Layanan yang ikut terkirim",
  coverage: ["Rawat jalan", "IGD", "Rawat inap", "Farmasi dan obat", "Laboratorium"],
  simrsNote: "Bekerja dengan SIMRS dari vendor, SIMRS buatan sendiri, maupun SIMRS yang vendornya sudah tidak aktif.",
} as const;

export const processSteps = {
  kicker: "Tahapan kerja sama",
  title: "Jelas sejak obrolan pertama.",
  steps: [
    {
      title: "Konsultasi awal",
      duration: "30 menit",
      text: "Kita lihat bersama posisi integrasi fasilitas Anda saat ini. Gratis.",
    },
    {
      title: "Audit",
      duration: "1 sampai 2 minggu",
      text: "Pemeriksaan SIMRS dan kualitas data, ditutup laporan tertulis.",
    },
    {
      title: "Proposal",
      duration: "sekitar 1 minggu",
      text: "Ruang lingkup, jadwal, dan biaya yang pasti. Tanpa biaya tersembunyi.",
    },
    {
      title: "Implementasi",
      duration: "8 sampai 10 minggu",
      text: "Pemasangan, pemetaan kode, uji coba, lalu go-live bertahap.",
    },
    { title: "Pendampingan", duration: "berkelanjutan", text: "Pemantauan harian, perbaikan, dan laporan bulanan." },
  ],
} as const;

export const security = {
  kicker: "Perlindungan data pasien",
  title: "Data pasien adalah amanah. Kami memperlakukannya begitu.",
  photoAlt: "Rak server dengan lampu indikator menyala di ruang data",
  points: [
    {
      icon: "lock" as IconName,
      title: "Akses baca saja",
      text: "Konektor tidak bisa mengubah atau menghapus data di SIMRS Anda.",
    },
    {
      icon: "server" as IconName,
      title: "Dipasang di server rumah sakit",
      text: "Data tidak disimpan di server kami. Satu-satunya tujuan kiriman adalah SATUSEHAT.",
    },
    {
      icon: "shield" as IconName,
      title: "Akses terbatas dan tercatat",
      text: "Setiap akses tim kami lewat jalur aman dan tercatat di log.",
    },
    {
      icon: "document" as IconName,
      title: "Perjanjian sesuai UU PDP",
      text: "Hak dan kewajiban kedua pihak atas data pribadi ditulis jelas sejak awal.",
    },
  ],
} as const;

export const about = {
  kicker: "Siapa yang mengerjakan",
  title: "Anda tahu persis siapa yang bertanggung jawab.",
  bio: `${site.productName} dijalankan oleh ${site.parentBrand}. Implementasi dipimpin langsung oleh ${site.founder.name}, ${site.founder.role.toLowerCase()}, yang berpengalaman membangun arsitektur sistem di industri keuangan yang diatur ketat dan di sistem informasi pelayanan publik.`,
  promise: "Satu penanggung jawab dari audit sampai pendampingan. Bukan nomor tiket.",
  photoPlaceholder: "Foto menyusul",
  linkedin: "Profil LinkedIn",
} as const;

export const contact = {
  kicker: "Konsultasi gratis",
  title: "Ketahui posisi integrasi SATUSEHAT fasilitas Anda dalam 30 menit.",
  subtitle:
    "Tanpa biaya dan tanpa komitmen. Anda pulang dengan gambaran jelas: apa yang sudah aman, apa yang tertinggal, dan langkah perbaikannya.",
  outcomes: ["Apa yang sudah aman", "Apa yang masih tertinggal", "Langkah perbaikannya"],
  pioneer: {
    title: "Program Mitra Perintis",
    text: "Untuk tiga fasilitas kesehatan pertama: audit gratis dan harga khusus, dengan izin menjadikan hasilnya studi kasus.",
    slots: (filled: number) => `${3 - filled} dari 3 slot masih terbuka`,
  },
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
      simrs: { label: "SIMRS yang dipakai", placeholder: "Contoh: buatan sendiri", autoComplete: "off" },
    },
    optional: "opsional",
    required: "wajib",
    submit: "Jadwalkan Konsultasi",
    submitting: "Mengirim…",
    note: "Kami menghubungi Anda dalam 1 hari kerja.",
    privacyLead: "Dengan mengirim, Anda menyetujui",
    privacyLink: "kebijakan privasi",
    errors: {
      required: "Bagian ini wajib diisi.",
      whatsapp: "Masukkan nomor WhatsApp yang valid, contoh 0812 3456 7890.",
      tooFast: "Mohon tunggu sebentar, lalu kirim lagi.",
      network: "Formulir gagal terkirim. Periksa koneksi Anda lalu coba lagi, atau hubungi kami lewat WhatsApp.",
      summary: "Ada isian yang perlu diperbaiki.",
    },
    waFallbackNote: "Formulir akan membuka WhatsApp dengan isian Anda, siap dikirim.",
  },
  waMessage: (f: Record<string, string>) =>
    [
      `Halo ${site.productName}, saya ingin menjadwalkan konsultasi integrasi SATUSEHAT.`,
      "",
      `Nama: ${f.name}`,
      `Jabatan: ${f.role}`,
      `RS/Klinik: ${f.facility}`,
      `Kota: ${f.city}`,
      `WhatsApp: ${f.whatsapp}`,
      f.simrs ? `SIMRS: ${f.simrs}` : "",
    ]
      .filter((l, i) => l || i === 1)
      .join("\n"),
} as const;
