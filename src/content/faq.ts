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
      q: "Apa itu XGATE?",
      a: "XGATE adalah solusi integrasi SATUSEHAT dari Naluris. Isinya dua: XGATE Gateway, software yang membaca data dari SIMRS, merapikannya sesuai standar nasional, lalu mengirimkannya ke SATUSEHAT, serta layanan untuk memasang dan memeliharanya.",
    },
    {
      q: "Apa bedanya dengan bridging SATUSEHAT biasa?",
      a: "Bridging sering berhenti di koneksi: data terkirim sebagian dan tidak ada yang tahu apa yang tertinggal. XGATE mengirim seluruh data yang diwajibkan, mencoba ulang jika gagal, menampilkan data yang belum lengkap beserta alasannya di dashboard, dan terus diperbarui selama masa pemeliharaan.",
    },
    {
      q: "Apakah kami harus mengganti SIMRS?",
      a: "Tidak. XGATE dipasang pada SIMRS yang sudah Anda pakai, termasuk SIMRS lama atau buatan sendiri. Staf tetap bekerja seperti biasa, tanpa input dobel.",
    },
    {
      q: "SIMRS kami buatan vendor yang sudah tidak aktif. Apakah bisa?",
      a: "Bisa. XGATE hanya membutuhkan akses baca ke database SIMRS, sehingga tidak bergantung pada vendornya.",
    },
    {
      q: "Berapa lama sampai berjalan?",
      a: "Umumnya 8 sampai 10 minggu sejak akses diberikan, tergantung kondisi sistem dan data. Go-live dijalankan bertahap per layanan agar pelayanan tidak terganggu.",
    },
    {
      q: "Berapa biayanya?",
      a: "Biaya bergantung pada kondisi SIMRS dan cakupan data, sehingga ditentukan setelah audit. Ada dua komponen: implementasi yang dibayar sekali dalam beberapa termin, dan pemeliharaan bulanan dengan kontrak tahunan yang sudah termasuk hak pakai XGATE Gateway.",
    },
    {
      q: "Apakah data pasien aman?",
      a: "XGATE Gateway hanya membaca data dari salinan (replika) database SIMRS, bukan database utama. Aksesnya melalui jalur aman dan tercatat, dan data hanya diproses untuk dikirim ke SATUSEHAT. Hak dan kewajiban tertuang dalam perjanjian pemrosesan data sesuai UU Pelindungan Data Pribadi.",
    },
    {
      q: "Kalau ada data yang gagal terkirim, siapa yang memperbaiki?",
      a: "Jika penyebabnya gangguan, sistem mencoba mengirim ulang secara otomatis, dan gangguan teknis ditangani Naluris. Jika penyebabnya data di SIMRS belum lengkap, misalnya NIK pasien kosong, data tersebut tampil di dashboard beserta alasannya agar petugas Anda bisa melengkapinya. Hanya faskes yang mengubah data rekam medisnya.",
    },
    {
      q: "Bagaimana jika aturan SATUSEHAT berubah?",
      a: "Selama berlangganan pemeliharaan bulanan, XGATE Gateway diperbarui setiap kali spesifikasi SATUSEHAT berubah.",
    },
    {
      q: "Apakah bisa untuk klinik?",
      a: "Bisa. Selain rumah sakit, XGATE juga untuk klinik utama, klinik pratama, dan laboratorium.",
    },
    {
      q: "Apa yang perlu kami siapkan?",
      a: "Akses baca ke database SIMRS, akun SATUSEHAT fasilitas Anda, dan satu orang penghubung dari tim Anda. XGATE Gateway disarankan dipasang di server milik faskes. Jika belum ada, server bisa kami sediakan.",
    },
    {
      q: "Apakah XGATE produk resmi Kementerian Kesehatan?",
      a: "Bukan. XGATE adalah solusi dari Naluris yang terhubung ke Platform SATUSEHAT milik Kementerian Kesehatan RI.",
    },
    {
      q: "Bagaimana jika kami membutuhkan SIMRS baru?",
      a: "XGATE tidak menggantikan SIMRS. Jika fasilitas Anda memang membutuhkan SIMRS baru yang terintegrasi SATUSEHAT, kebutuhan itu dilayani oleh layanan pengembangan software Naluris.",
    },
  ],
} as const;
