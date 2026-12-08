import { site } from "@/config/site";

/**
 * Copy final halaman utama (SPEC bagian 7). Ubah teks di sini, bukan di komponen.
 * Angka di Monitor Kepatuhan dan simulasi demo adalah ILUSTRASI dan selalu diberi label.
 */

export const hero = {
  eyebrow: "INTEGRASI SATUSEHAT · RUMAH SAKIT & KLINIK",
  titleLead: "Data rumah sakit Anda terkirim lengkap ke SATUSEHAT.",
  titleAccent: "Tanpa ganti SIMRS.",
  subtitle:
    "Kami menghubungkan SIMRS yang sudah Anda pakai ke SATUSEHAT, termasuk IGD dan rawat inap. Staf berhenti mengetik ulang data, dan Anda bisa memantau kepatuhan setiap hari.",
  ctaPrimary: "Jadwalkan Demo Gratis",
  ctaSecondary: "Tanya via WhatsApp",
  guarantees: ["SIMRS Anda tidak diubah", "Data pasien tetap di rumah sakit", "Berjalan dalam 8–10 minggu"],
  monitor: {
    label: "Contoh tampilan Monitor Kepatuhan (angka ilustrasi)",
    header: "MONITOR KEPATUHAN · HARI INI",
    live: "LIVE",
    illustration: "Ilustrasi",
    score: 97,
    scoreText: "kunjungan terkirim ke SATUSEHAT",
    modules: [
      { name: "Pendaftaran", value: 99 },
      { name: "Diagnosis", value: 97 },
      { name: "Obat", value: 94 },
      { name: "Laboratorium", value: 95 },
    ],
    alert: { count: 31, text: "data tertahan · NIK pasien belum diisi", action: "Perbaiki" },
    toast: { title: "Terkirim otomatis", detail: "Kunjungan REG-26-00123" },
    trace: { from: "SIMRS", to: "SATUSEHAT" },
  },
} as const;

export const audience = {
  label: "Dirancang untuk",
  items: ["Rumah Sakit Swasta", "RSUD", "Klinik Utama", "Klinik Pratama", "Laboratorium"],
  note: "Bekerja dengan SIMRS lama, SIMRS buatan sendiri, maupun SIMRS yang vendornya sudah tidak aktif.",
} as const;

export const problems = {
  eyebrow: "DIAGNOSIS AWAL",
  title: "Apakah ini terjadi di rumah sakit Anda?",
  carouselLabel: "Daftar gejala",
  items: [
    {
      code: "GEJALA 01",
      title: "Sudah terhubung, tapi status masih merah.",
      text: "Koneksi ke SATUSEHAT ada, tetapi data yang terkirim jauh dari lengkap.",
      visual: "status" as const,
    },
    {
      code: "GEJALA 02",
      title: "IGD dan rawat inap tertinggal.",
      text: "Rawat jalan terkirim, sementara layanan yang paling sibuk justru tidak ikut terkirim.",
      visual: "photo" as const,
      photo: {
        name: "hallway-dark" as const,
        alt: "Koridor rawat inap rumah sakit yang remang dengan deretan tempat tidur pasien",
      },
    },
    {
      code: "GEJALA 03",
      title: "Staf mengetik ulang setiap hari.",
      text: "Petugas rekam medis menyalin data ke aplikasi lain, waktu habis, data tetap tertinggal.",
      visual: "photo" as const,
      photo: {
        name: "laptop-stethoscope" as const,
        alt: "Tangan petugas kesehatan mengetik di laptop dengan stetoskop di meja",
      },
    },
    {
      code: "GEJALA 04",
      title: "Vendor SIMRS sulit diandalkan.",
      text: "Lambat, mahal, atau sudah tidak aktif, sementara tenggat kepatuhan terus berjalan.",
      visual: "ticket" as const,
    },
  ],
  statusMini: [
    { label: "Rawat jalan", status: "ok" as const, chip: "Terkirim" },
    { label: "IGD", status: "fail" as const, chip: "Belum" },
    { label: "Rawat inap", status: "fail" as const, chip: "Belum" },
  ],
  ticket: {
    code: "TIKET KE VENDOR",
    status: "Menunggu",
    lines: ["Permintaan: kirim data IGD ke SATUSEHAT", "Balasan vendor: belum ada"],
  },
  illustration: "Ilustrasi",
  closing: "Satu saja dari gejala ini cukup menjadi alasan untuk bicara dengan kami.",
} as const;

export const howItWorks = {
  eyebrow: "ALUR KERJA",
  title: "Tiga langkah. Tanpa mengganggu pelayanan.",
  titleAccent: "Tanpa mengganggu pelayanan.",
  steps: [
    {
      tag: "SIMRS ANDA",
      title: "Kami membaca data dari SIMRS Anda.",
      text: "Hanya membaca, tidak pernah mengubah apa pun di sistem Anda.",
    },
    {
      tag: `SIMPUL`,
      title: "Data dirapikan sesuai standar nasional.",
      text: "Diagnosis, obat, dan hasil lab dicocokkan dengan kode yang diminta SATUSEHAT.",
    },
    {
      tag: "SATUSEHAT",
      title: "Terkirim otomatis, setiap hari.",
      text: "Jika ada yang gagal, sistem mencoba lagi dan memberi tahu tim Anda apa yang perlu diperbaiki.",
    },
  ],
  note: "SIMRS tidak diubah. Data tidak keluar dari rumah sakit, kecuali yang dikirim ke SATUSEHAT.",
} as const;

export const demo = {
  eyebrow: "LIHAT LANGSUNG",
  title: "Lihat cara kerjanya dalam 3 menit.",
  subtitle: "Dari pasien mendaftar sampai datanya tercatat di SATUSEHAT, tanpa ada yang mengetik ulang.",
  playVideo: "Putar video demo",
  poster: {
    name: "nurse-cathlab" as const,
    alt: "Perawat bekerja di depan beberapa monitor di ruang kontrol rumah sakit",
  },
  sim: {
    label: "Simulasi alur data",
    illustration: "Simulasi · data contoh",
    play: "Putar simulasi",
    replay: "Putar ulang",
    playing: "Simulasi berjalan…",
    patient: {
      reg: "REG-26-00123",
      name: "Pasien contoh",
      nik: "3201 •••• •••• 0001",
      poli: "IGD",
      dx: "J06.9",
      dxText: "Infeksi saluran napas atas",
    },
    steps: [
      { title: "Pasien didaftarkan", text: "Petugas mendaftarkan pasien di SIMRS seperti biasa.", status: "Di SIMRS" },
      {
        title: "Data dirapikan & dikirim",
        text: "Diagnosis dicocokkan ke kode ICD-10, lalu dikirim otomatis.",
        status: "Mengirim",
      },
      {
        title: "Tercatat di SATUSEHAT",
        text: "Status berubah menjadi Terkirim. Tidak ada yang mengetik ulang.",
        status: "Terkirim",
      },
    ],
    log: [
      "Membaca kunjungan baru dari SIMRS",
      "Mencocokkan diagnosis ke ICD-10",
      "Mengirim ke SATUSEHAT",
      "Diterima · status Terkirim",
    ],
  },
  cta: "Mau lihat dengan data rumah sakit Anda? Jadwalkan demo.",
} as const;

export const benefits = {
  eyebrow: "HASIL YANG ANDA DAPAT",
  title: "Yang berubah setelah terintegrasi.",
  accreditation: {
    title: "Tenang menghadapi akreditasi dan pengawasan.",
    text: "Laporan kepatuhan bulanan siap Anda tunjukkan kapan saja.",
    report: { header: "LAPORAN KEPATUHAN · BULANAN", label: "Ilustrasi" },
    photo: { name: "doctor-tablet-mri" as const, alt: "Dokter meninjau data pasien di tablet" },
  },
  staff: {
    title: "Staf kembali ke pekerjaan utamanya.",
    text: "Tidak ada lagi jam habis untuk mengetik ulang data.",
    counter: "INPUT DOBEL: 0",
    photo: { name: "nurse-hijab" as const, alt: "Perawat berhijab dan bermasker di rumah sakit" },
  },
  services: {
    title: "Semua layanan ikut terkirim.",
    text: "Rawat jalan, IGD, rawat inap, obat, dan laboratorium.",
    modules: ["Rawat Jalan", "IGD", "Rawat Inap", "Obat", "Laboratorium"],
  },
  fixes: {
    title: "Tahu persis apa yang perlu diperbaiki.",
    text: "Data yang tertahan muncul lengkap dengan alasannya, misalnya NIK pasien belum diisi.",
    rows: [
      { reg: "REG-26-00412", reason: "NIK pasien belum diisi" },
      { reg: "REG-26-00419", reason: "Kode obat belum dipetakan" },
      { reg: "REG-26-00431", reason: "Dokter belum terdaftar" },
    ],
    chip: "Tertahan",
  },
  cost: {
    title: "Investasi lebih kecil dari ganti SIMRS.",
    text: "Sistem yang sudah dipakai staf tetap berjalan. Tidak ada pelatihan ulang besar-besaran.",
    compare: [
      { label: "Ganti SIMRS", points: ["Migrasi data", "Pelatihan ulang", "Risiko gangguan layanan"] },
      { label: `Pakai ${site.productName}`, points: ["SIMRS tetap", "Staf tetap bekerja biasa", "Berjalan bertahap"] },
    ],
  },
  support: {
    title: "Didampingi, bukan ditinggal.",
    text: "Kami memantau kiriman setiap hari dan menyesuaikan jika aturan berubah.",
    photo: { name: "engineer-monitors" as const, alt: "Engineer memantau sistem di beberapa layar komputer" },
    tag: "PEMANTAUAN HARIAN",
  },
} as const;

export const beforeAfter = {
  title: "Bedanya terasa sejak minggu pertama.",
  toggleLabel: "Bandingkan sebelum dan sesudah",
  before: { label: "Sebelum", code: "KONDISI AWAL" },
  after: { label: "Sesudah", code: `DENGAN ${site.productName.toUpperCase()}` },
  rows: [
    ["Staf mengetik ulang data setiap hari", "Data terkirim otomatis dari SIMRS"],
    ["IGD dan rawat inap sering tertinggal", "Semua layanan ikut terkirim"],
    ["Tidak tahu data mana yang gagal", "Daftar data tertahan beserta alasannya"],
    ["Panik menjelang akreditasi", "Laporan kepatuhan siap setiap bulan"],
    ["Bergantung pada vendor SIMRS", "Ada tim yang memantau setiap hari"],
  ],
} as const;

export const security = {
  eyebrow: "PERLINDUNGAN DATA PASIEN",
  title: "Data pasien adalah amanah. Kami memperlakukannya begitu.",
  titleAccent: "amanah.",
  points: [
    { title: "Hanya membaca.", text: "Kami tidak bisa mengubah atau menghapus data di SIMRS Anda." },
    {
      title: "Data tetap di rumah sakit.",
      text: "Sistem dipasang di server Anda sendiri. Satu-satunya tujuan kiriman adalah SATUSEHAT.",
    },
    { title: "Akses terbatas dan tercatat.", text: "Setiap akses melalui jalur aman dan tercatat lengkap." },
    {
      title: "Perjanjian sesuai UU Pelindungan Data Pribadi.",
      text: "Hak dan kewajiban kedua pihak tertulis jelas sejak awal.",
    },
  ],
  vault: {
    header: "SERVER RUMAH SAKIT",
    rows: ["NIK  3201 •••• •••• 0001", "NAMA  S••••• A•••••", "DX  J06.9"],
    mode: "AKSES: BACA SAJA",
    log: "LOG AKSES TERCATAT",
  },
  photo: { name: "server-rack" as const, alt: "Rak server dengan lampu indikator hijau" },
} as const;

export const processSteps = {
  eyebrow: "TAHAPAN",
  title: "Dari obrolan pertama sampai berjalan.",
  steps: [
    {
      title: "Cek kepatuhan gratis",
      duration: "30 MENIT",
      text: "Kita lihat bersama posisi kepatuhan rumah sakit Anda saat ini.",
    },
    {
      title: "Audit sistem & data",
      duration: "1–2 MINGGU",
      text: "Kami memeriksa SIMRS dan kualitas data, lalu memberi laporan yang jelas.",
    },
    {
      title: "Proposal & kesepakatan",
      duration: "±1 MINGGU",
      text: "Ruang lingkup, jadwal, dan biaya yang pasti. Tanpa biaya tersembunyi.",
    },
    {
      title: "Implementasi",
      duration: "8–10 MINGGU",
      text: "Pemasangan, pencocokan data, uji coba, lalu berjalan bertahap.",
    },
    {
      title: "Pendampingan bulanan",
      duration: "BERKELANJUTAN",
      text: "Pemantauan harian, perbaikan, dan laporan rutin.",
    },
  ],
} as const;

export const pioneer = {
  band: "KUOTA TERBATAS · 3 FASKES",
  title: "Program Mitra Perintis",
  textLead: "Untuk tiga fasilitas kesehatan pertama, kami memberikan",
  offer1: "audit gratis",
  offer2: "harga khusus",
  textTail: "Sebagai gantinya, kami meminta izin menjadikan hasilnya sebagai studi kasus.",
  cta: "Daftar Jadi Mitra Perintis",
  slots: ["SLOT 01", "SLOT 02", "SLOT 03"],
  slotOpen: "Terbuka",
  slotFilled: "Terisi",
} as const;

export const about = {
  eyebrow: "DI BALIK LAYAR",
  title: "Dipegang langsung oleh engineer berpengalaman.",
  bio: `${site.founder.name} adalah ${site.founder.role} di ${site.parentBrand}. Berpengalaman membangun arsitektur sistem di industri keuangan yang diatur ketat dan sistem informasi pelayanan publik. Setiap implementasi ditangani langsung, sehingga Anda selalu tahu siapa yang bertanggung jawab.`,
  card: { org: site.parentBrand.toUpperCase(), id: "ID · 001", label: "PENANGGUNG JAWAB IMPLEMENTASI" },
  photoAlt: `Foto ${site.founder.name}`,
  placeholderAlt: `Ilustrasi siluet sebagai pengganti foto ${site.founder.name}`,
  linkedin: "Profil LinkedIn",
} as const;

export const contact = {
  title: "Ketahui posisi kepatuhan rumah sakit Anda dalam 30 menit.",
  titleAccent: "dalam 30 menit.",
  subtitle:
    "Gratis, tanpa komitmen. Anda akan tahu apa yang sudah aman, apa yang tertinggal, dan langkah perbaikannya.",
  form: {
    heading: "Formulir cek kepatuhan",
    code: "FORMULIR · CEK GRATIS",
    fields: {
      name: { label: "Nama", placeholder: "Nama lengkap", autoComplete: "name" },
      role: { label: "Jabatan", placeholder: "Contoh: Direktur", autoComplete: "organization-title" },
      facility: { label: "Nama RS/Klinik", placeholder: "Contoh: RS Sehat Sentosa", autoComplete: "organization" },
      city: { label: "Kota", placeholder: "Contoh: Semarang", autoComplete: "address-level2" },
      whatsapp: { label: "Nomor WhatsApp", placeholder: "08xx xxxx xxxx", autoComplete: "tel" },
      simrs: { label: "SIMRS yang dipakai", placeholder: "Contoh: buatan sendiri", autoComplete: "off" },
    },
    optional: "opsional",
    required: "wajib",
    submit: "Jadwalkan Cek Gratis",
    submitting: "Mengirim…",
    submitWhatsapp: "Jadwalkan Cek Gratis",
    note: "Kami menghubungi Anda dalam 1 hari kerja.",
    privacyLead: "Dengan mengirim, Anda menyetujui",
    privacyLink: "kebijakan privasi",
    errors: {
      required: "Bagian ini wajib diisi.",
      whatsapp: "Masukkan nomor WhatsApp yang valid, contoh 0812 3456 7890.",
      tooFast: "Mohon tunggu sebentar, lalu kirim lagi.",
      network: "Formulir gagal terkirim. Periksa koneksi Anda, lalu coba lagi, atau hubungi kami lewat WhatsApp.",
      summary: "Ada isian yang perlu diperbaiki.",
    },
    waFallbackNote: "Formulir akan membuka WhatsApp dengan isian Anda, siap dikirim.",
  },
  quick: {
    title: "Jalur cepat",
    text: "Lebih suka langsung bicara? Kirim pesan, kami balas di jam kerja.",
    outcomesTitle: "HASIL CEK 30 MENIT",
    outcomes: ["Apa yang sudah aman", "Apa yang masih tertinggal", "Langkah perbaikannya"],
    whatsapp: "Chat via WhatsApp",
    calendar: "Pilih Jadwal Sendiri",
    email: "Atau email",
  },
  waMessage: (f: Record<string, string>) =>
    [
      "Halo, saya ingin menjadwalkan cek kepatuhan SATUSEHAT gratis.",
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
