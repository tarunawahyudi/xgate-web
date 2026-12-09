/**
 * FAQ (SPEC 7.13). Dipakai untuk akordeon dan JSON-LD FAQPage,
 * sehingga teks yang terlihat dan structured data selalu identik.
 */
export const faq = {
  kicker: "Pertanyaan umum",
  title: "Yang sering ditanyakan pimpinan fasilitas kesehatan.",
  aside: {
    title: "Pertanyaan Anda belum ada di sini?",
    text: "Tanyakan langsung. Kami biasanya membalas di hari kerja yang sama.",
    cta: "Tanya via WhatsApp",
  },
  items: [
    {
      q: "Apa bedanya XGATE dengan membeli aplikasi integrasi?",
      a: "Aplikasi integrasi diserahkan lalu urusan pemasangan, pemetaan kode, dan pemantauan kembali ke tim Anda. XGATE adalah layanan: tim kami yang memasang, memetakan, menguji, lalu memantau kiriman setiap hari dan menyesuaikan saat aturan berubah.",
    },
    {
      q: "Apakah kami harus mengganti SIMRS?",
      a: "Tidak. Kami bekerja dengan SIMRS yang sudah Anda pakai, termasuk SIMRS lama atau buatan sendiri. Staf tetap bekerja seperti biasa.",
    },
    {
      q: "SIMRS kami buatan vendor yang sudah tidak aktif. Apakah bisa?",
      a: "Bisa. Kami hanya membutuhkan akses baca ke data SIMRS. Kondisi ini justru yang paling sering kami tangani.",
    },
    {
      q: "Berapa lama sampai berjalan?",
      a: "Umumnya 8 sampai 10 minggu sejak akses diberikan, tergantung kondisi sistem dan data. Kami menjalankannya bertahap agar pelayanan tidak terganggu.",
    },
    {
      q: "Berapa biayanya?",
      a: "Biaya bergantung pada kondisi SIMRS dan layanan yang ingin dikirim. Karena itu kami mulai dengan konsultasi gratis dan audit, lalu memberikan penawaran tertulis: biaya implementasi sekali jalan dan biaya pendampingan bulanan.",
    },
    {
      q: "Apakah data pasien aman?",
      a: "Konektor kami hanya membaca data, dipasang di server rumah sakit, dan setiap akses tim kami tercatat. Semua tertuang dalam perjanjian pemrosesan data sesuai UU Pelindungan Data Pribadi.",
    },
    {
      q: "Bagaimana jika aturan SATUSEHAT berubah?",
      a: "Dalam layanan pendampingan bulanan, kami memantau perubahan dan menyesuaikan sistem agar kiriman tetap sesuai.",
    },
    {
      q: "Apakah bisa untuk klinik?",
      a: "Bisa. Selain rumah sakit, kami juga melayani klinik utama, klinik pratama, dan laboratorium.",
    },
    {
      q: "Apa yang perlu kami siapkan?",
      a: "Satu server atau komputer di jaringan rumah sakit, akses baca ke database SIMRS, akun SATUSEHAT fasilitas Anda, dan satu orang penghubung dari tim Anda.",
    },
    {
      q: "Kalau ada data yang gagal terkirim, siapa yang memperbaiki?",
      a: "Kesalahan sistem kami tangani. Jika penyebabnya data yang belum lengkap di SIMRS, misalnya NIK pasien kosong, kami tunjukkan daftar lengkapnya agar petugas Anda bisa melengkapinya dengan mudah.",
    },
    {
      q: "Apa bedanya dengan bridging SATUSEHAT biasa?",
      a: "Bridging sering berhenti di koneksi: data terkirim sebagian dan tidak ada yang memantau. Layanan XGATE mencakup pencocokan kode (diagnosis, obat, hasil lab), kiriman otomatis setiap hari, daftar data yang tertahan beserta alasannya, dan pendampingan bulanan.",
    },
  ],
} as const;
