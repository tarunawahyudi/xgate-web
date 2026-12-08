import { site } from "@/config/site";

/**
 * Teks kebijakan privasi & syarat penggunaan (ringkas).
 * TODO(verifikasi): tinjau oleh penasihat hukum Naluris sebelum produksi.
 */
export const legalUpdated = "8 Desember 2026";

type Block = { heading: string; body: string[] };

export const privacy: { title: string; description: string; intro: string; sections: Block[] } = {
  title: "Kebijakan Privasi",
  description: `Cara ${site.parentBrand} mengumpulkan, memakai, dan melindungi data yang Anda isi di formulir situs ${site.productName}.`,
  intro: `Kebijakan ini menjelaskan data apa yang kami kumpulkan melalui situs ${site.productName}, untuk apa data itu dipakai, dan hak Anda atas data tersebut, sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).`,
  sections: [
    {
      heading: "Data yang kami kumpulkan",
      body: [
        "Saat Anda mengisi formulir cek kepatuhan: nama, jabatan, nama rumah sakit atau klinik, kota, nomor WhatsApp, dan (jika Anda isi) nama SIMRS yang dipakai.",
        "Situs ini tidak meminta data pasien. Mohon tidak menuliskan data pasien di formulir atau pesan apa pun.",
        "Jika analitik diaktifkan, kami memakai layanan analitik yang tidak memakai cookie pelacak dan tidak menyimpan data yang mengidentifikasi Anda secara pribadi.",
      ],
    },
    {
      heading: "Untuk apa data dipakai",
      body: [
        "Menghubungi Anda untuk menjadwalkan cek kepatuhan atau demo yang Anda minta.",
        "Menyiapkan percakapan awal, misalnya memahami jenis fasilitas dan SIMRS Anda.",
        "Kami tidak menjual data Anda dan tidak memakainya untuk iklan pihak ketiga.",
      ],
    },
    {
      heading: "Dasar pemrosesan",
      body: [
        "Kami memproses data berdasarkan persetujuan yang Anda berikan saat mengirim formulir atau menghubungi kami.",
      ],
    },
    {
      heading: "Pihak yang terlibat",
      body: [
        "Isian formulir dapat dikirim melalui layanan formulir pihak ketiga ke email tim kami, atau melalui WhatsApp jika Anda memilih jalur itu. Layanan tersebut hanya meneruskan data, bukan memakainya untuk tujuan lain.",
      ],
    },
    {
      heading: "Berapa lama data disimpan",
      body: [
        "Data kontak disimpan selama masih diperlukan untuk komunikasi dan penjajakan kerja sama, paling lama 2 tahun sejak kontak terakhir, kecuali Anda meminta penghapusan lebih awal.",
      ],
    },
    {
      heading: "Hak Anda",
      body: [
        "Anda berhak meminta akses, perbaikan, atau penghapusan data Anda, serta menarik persetujuan kapan saja.",
        `Kirim permintaan ke ${site.email}. Kami menanggapi dalam waktu yang wajar sesuai UU PDP.`,
      ],
    },
    {
      heading: "Keamanan",
      body: ["Kami membatasi akses ke data formulir hanya untuk tim yang perlu menindaklanjuti permintaan Anda."],
    },
  ],
};

export const terms: { title: string; description: string; intro: string; sections: Block[] } = {
  title: "Syarat & Ketentuan",
  description: `Syarat penggunaan situs ${site.productName} oleh ${site.parentBrand}.`,
  intro: `Dengan memakai situs ini, Anda menyetujui ketentuan berikut. Situs ini adalah situs informasi produk ${site.productName} milik ${site.parentBrand}.`,
  sections: [
    {
      heading: "Isi situs",
      body: [
        "Informasi di situs ini bersifat umum dan dapat berubah tanpa pemberitahuan. Ruang lingkup, jadwal, dan biaya layanan yang mengikat hanya yang tertulis dalam penawaran dan perjanjian resmi.",
        "Angka pada tampilan Monitor Kepatuhan dan simulasi demo adalah ilustrasi, bukan data fasilitas mana pun.",
        "Informasi regulasi disertai tautan ke sumber resmi. Untuk keputusan kepatuhan, selalu rujuk dokumen resmi Kementerian Kesehatan.",
      ],
    },
    {
      heading: "Merek",
      body: [
        `${site.productName} adalah produk ${site.parentBrand} dan bukan bagian dari Kementerian Kesehatan Republik Indonesia. SATUSEHAT adalah platform milik Kementerian Kesehatan RI. Penyebutan SATUSEHAT di situs ini hanya untuk menjelaskan fungsi integrasi.`,
      ],
    },
    {
      heading: "Penggunaan yang wajar",
      body: [
        "Anda tidak boleh memakai situs ini untuk mengirim spam, kode berbahaya, atau data pasien melalui formulir.",
      ],
    },
    {
      heading: "Tautan ke situs lain",
      body: ["Kami tidak bertanggung jawab atas isi situs pihak lain yang ditautkan dari halaman ini."],
    },
    {
      heading: "Kontak",
      body: [`Pertanyaan tentang ketentuan ini dapat dikirim ke ${site.email}.`],
    },
  ],
};

export const thanks = {
  title: "Terima kasih. Permintaan Anda sudah kami terima.",
  accent: "sudah kami terima.",
  text: "Kami menghubungi Anda dalam 1 hari kerja untuk menjadwalkan cek kepatuhan.",
  waNote: "Jika Anda mengirim lewat WhatsApp, pastikan pesannya sudah terkirim di aplikasi WhatsApp.",
  stepsTitle: "Langkah berikutnya",
  steps: [
    { code: "01", title: "Kami menghubungi Anda", text: "Lewat WhatsApp, untuk menyepakati jadwal 30 menit." },
    {
      code: "02",
      title: "Cek kepatuhan bersama",
      text: "Kita lihat posisi data rumah sakit Anda saat ini di SATUSEHAT.",
    },
    {
      code: "03",
      title: "Anda menerima ringkasan",
      text: "Apa yang sudah aman, apa yang tertinggal, dan langkah perbaikannya.",
    },
  ],
  whatsapp: "Chat via WhatsApp sekarang",
  back: "Kembali ke beranda",
};

export const notFound = {
  title: "Halaman ini tidak ditemukan.",
  text: "Tautannya mungkin salah ketik atau halamannya sudah dipindahkan. Denyutnya tetap ada, kok.",
  back: "Kembali ke beranda",
  code: "404 · SINYAL HILANG",
};
