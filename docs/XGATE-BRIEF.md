# XGATE — Brief Bisnis

> Dokumen ini adalah acuan utama tentang apa itu XGATE, apa yang dijual, kepada siapa, dan bagaimana bisnisnya berjalan.

---

## 1. Definisi

> **XGATE adalah solusi integrasi SATUSEHAT untuk fasilitas pelayanan kesehatan. XGATE membuat seluruh data dari SIMRS yang sudah dipakai faskes terkirim otomatis dan lengkap ke Platform SATUSEHAT, tanpa harus mengganti SIMRS.**

- XGATE disebut sebagai **solusi integrasi SATUSEHAT**: gabungan software dan layanan untuk memasang serta menjaganya tetap berjalan.
- Penulisan nama selalu **XGATE**.
- XGATE berdiri sendiri, tanpa brand induk.

## 2. Komponen XGATE

> **Internal.** "XGATE Gateway" adalah istilah internal untuk software-nya. Di website dan materi untuk klien, cukup sebut **XGATE** sebagai satu layanan integrasi SATUSEHAT. Jangan memisahkan software dan layanan implementasi.

| Komponen | Isi | Kepemilikan |
| --- | --- | --- |
| **XGATE Gateway** | Software yang membaca data dari SIMRS faskes, merapikannya sesuai standar nasional, mengirimkannya ke SATUSEHAT, mencoba ulang jika gagal, dan menampilkan dashboard kepatuhan | Milik XGATE. Faskes mendapat hak pakai selama berlangganan |
| **Layanan XGATE** | Audit, implementasi (penyesuaian dengan SIMRS faskes, pencocokan data ke kode standar, uji coba, berjalan bertahap, pelatihan), serta layanan pemeliharaan bulanan | Pekerjaan khusus faskes (konfigurasi, hasil pencocokan data) menjadi milik faskes |

**Yang dibeli faskes adalah hasil:** seluruh data terkirim lengkap ke SATUSEHAT setiap hari, tanpa input dobel, dan tanpa mengganti SIMRS.

## 3. Masalah yang diselesaikan

- Setiap fasilitas pelayanan kesehatan wajib menyelenggarakan rekam medis elektronik yang terhubung dengan SATUSEHAT. Kementerian Kesehatan sudah menjatuhkan sanksi administratif kepada faskes yang datanya belum terkirim lengkap, dan kelengkapan data berpengaruh pada akreditasi.
- Banyak faskes memakai SIMRS lama, SIMRS buatan sendiri, atau SIMRS dari vendor yang lambat atau sudah tidak aktif, sehingga datanya tidak terkirim atau hanya terkirim sebagian.
- Akibatnya:
  - Staf mengetik ulang data ke aplikasi lain (input dobel).
  - Data yang terkirim tidak lengkap.
  - Pimpinan tidak tahu data mana yang gagal terkirim dan kenapa.

## 4. Pelanggan

- **Jenis faskes:** rumah sakit (swasta dan RSUD), klinik utama, klinik pratama, dan laboratorium yang sudah memakai SIMRS atau sistem klinik tetapi belum terintegrasi penuh dengan SATUSEHAT. **Prioritas awal: rumah sakit.**
- **Pengambil keputusan:** direktur, owner, CEO, dan pimpinan faskes (umumnya non-teknis).
- **Pengguna harian:** kepala IT, petugas pendaftaran, rekam medis, farmasi, dan laboratorium.
- **Wilayah awal:** Bekasi dan sekitarnya. Pekerjaan dapat dilakukan secara remote.

## 5. Yang dijual

| Tahap | Bentuk | Model pembayaran |
| --- | --- | --- |
| **Cek kepatuhan** | Sesi sekitar 30 menit untuk melihat posisi kepatuhan SATUSEHAT faskes | Gratis |
| **Audit sistem & data** | Pemeriksaan SIMRS dan kualitas data, laporan kondisi, celah, dan rekomendasi | Gratis atau berbayar ringan, dipotong dari nilai proyek bila lanjut |
| **Implementasi** | Pemasangan XGATE Gateway, penyesuaian dengan SIMRS, pencocokan data, uji coba, berjalan bertahap, pelatihan, SOP. Umumnya 8–10 minggu sejak akses diberikan | Sekali bayar, dalam termin (misalnya: tanda tangan kontrak, go-live, serah terima) |
| **Layanan pemeliharaan bulanan** | Hak pakai XGATE Gateway, pembaruan saat spesifikasi SATUSEHAT berubah, penanganan gangguan teknis, bantuan pencocokan data baru, laporan kepatuhan bulanan, dukungan dengan waktu respons yang disepakati | Bulanan, kontrak tahunan |

- Harga ditentukan setelah audit, karena bergantung pada kondisi SIMRS dan cakupan data. Angka yang pernah dibahas (misalnya implementasi sekitar Rp60 juta dan pemeliharaan sekitar Rp4 juta per bulan untuk rumah sakit tipe C) **masih ilustrasi**, belum hasil riset pasar.
- **Program Mitra Perintis:** untuk 3 faskes pertama, audit gratis dan harga khusus, dengan syarat bersedia dijadikan studi kasus.

## 6. Cara kerja

1. **Membaca** data dari SIMRS faskes melalui database replika (salinan), bukan database utama, sehingga kinerja SIMRS tidak terganggu. Hanya membaca, tidak pernah mengubah atau menghapus data.
2. **Merapikan** data sesuai standar nasional, misalnya diagnosis, obat, dan hasil laboratorium dicocokkan dengan kode yang diminta SATUSEHAT.
3. **Mengirim** seluruh data secara otomatis setiap hari. Jika gagal karena gangguan, sistem mencoba lagi. Jika gagal karena data di SIMRS belum lengkap, data tersebut ditampilkan di dashboard beserta alasannya.

**Cakupan:** seluruh data pelayanan yang diwajibkan SATUSEHAT dari semua jenis layanan faskes. Data yang membutuhkan sistem pendukung khusus di faskes (misalnya radiologi yang memerlukan sistem pencitraan) dikerjakan bertahap sesuai kesiapan faskes.

**Lokasi pemasangan:** XGATE Gateway direkomendasikan dipasang di server milik faskes. Jika faskes belum memiliki server, XGATE menyediakan server yang dipasang di faskes atau di VPS. Lokasi server adalah informasi teknis, bukan poin keunggulan, jadi tidak ditonjolkan di materi pemasaran.

**Keamanan:**
- Data pasien hanya diproses untuk dikirim ke SATUSEHAT, tidak dipakai untuk keperluan lain.
- Akses ke database SIMRS hanya baca, melalui jalur aman, dan tercatat.
- Hak dan kewajiban tertuang dalam perjanjian pemrosesan data sesuai UU Pelindungan Data Pribadi, dengan faskes sebagai pengendali data dan XGATE sebagai pemroses data.

## 7. Pembagian peran

| Pihak | Peran |
| --- | --- |
| **Faskes** | Pemilik data dan sistem. **Memantau kepatuhan sendiri melalui dashboard XGATE**, dan memperbaiki data yang belum lengkap di SIMRS (misalnya NIK pasien kosong, diagnosis belum berkode). Hanya faskes yang mengubah data rekam medisnya |
| **XGATE** | Menyediakan dan memelihara XGATE Gateway: memastikan sistem berjalan, menangani gangguan teknis, menyesuaikan sistem saat aturan SATUSEHAT berubah, dan membantu pencocokan data baru (selama berlangganan pemeliharaan) |

Dashboard menunjukkan dengan jelas data mana yang belum lengkap dan penyebabnya, sehingga faskes memegang kendali atas kepatuhannya sendiri.

## 8. Pembeda XGATE

- **Tanpa ganti SIMRS.** Bisa dipasang pada SIMRS lama, buatan sendiri, atau yang vendornya sudah tidak aktif.
- **Seluruh data terkirim lengkap, bukan sebagian.**
- **Tanpa input dobel.** Staf tidak perlu lagi mengetik ulang ke aplikasi lain.
- **Kendali di tangan faskes.** Dashboard kepatuhan dan daftar data yang belum lengkap beserta alasannya.
- **Hanya membaca data, dari database replika.** XGATE Gateway membaca dari salinan database SIMRS, bukan database utama, dan tidak pernah mengubah atau menghapus data di SIMRS.
- **Ditangani langsung oleh engineer berpengalaman.**

## 9. Batasan

- **XGATE bukan SIMRS.** XGATE tidak menggantikan sistem yang sudah dipakai faskes, tetapi menghubungkannya ke SATUSEHAT.
- **Jika faskes membutuhkan SIMRS baru** yang terintegrasi SATUSEHAT, kebutuhan itu dilayani sebagai **proyek terpisah**, di luar solusi XGATE. Faskes tidak dirujuk ke vendor lain atau SIMRS open source.
- **XGATE bukan produk resmi Kementerian Kesehatan.** SATUSEHAT hanya disebut sebagai keterangan ("integrasi SATUSEHAT"), tidak dipakai sebagai nama produk atau logo.
- Layanan lain di luar integrasi SATUSEHAT (misalnya integrasi sistem lain atau migrasi data) ditangani sebagai proyek terpisah.

## 10. Model bisnis dan arah perkembangan

**Sumber pendapatan:**
1. Implementasi (sekali bayar per faskes).
2. Layanan pemeliharaan bulanan (pendapatan berulang, termasuk hak pakai XGATE Gateway).
3. Audit berbayar (opsional).
4. Proyek tambahan dari faskes yang sama, misalnya pengembangan SIMRS.

**Tahapan:**
| Tahap | Kondisi | Fokus |
| --- | --- | --- |
| 1. Awal | Banyak penyesuaian per faskes | Klien pertama, Program Mitra Perintis, studi kasus |
| 2. Produktisasi | Paket standar, penyesuaian siap pakai untuk SIMRS yang umum, pencocokan data yang bisa dipakai ulang | Waktu implementasi lebih singkat, margin naik |
| 3. Produk | XGATE Gateway dapat dilisensikan ke mitra atau vendor SIMRS, atau ditawarkan sebagai langganan untuk klinik | Skala lebih luas |

Nama XGATE tetap sama di semua tahap. Yang berubah hanya porsi produk dan layanannya.

## 11. Kondisi saat ini

- Tahap persiapan. Belum ada klien.
- Sudah tersedia: nama dan logo XGATE, akun developer SATUSEHAT, contoh proposal, simulasi proyek, dan rencana proof of concept.
- Langkah berikutnya: proof of concept di lingkungan uji SATUSEHAT, video demo, website, legalitas usaha, lalu penjangkauan calon klien pertama melalui Program Mitra Perintis.

## 12. Ringkasan satu paragraf

> XGATE adalah solusi integrasi SATUSEHAT untuk fasilitas pelayanan kesehatan. XGATE menghubungkan SIMRS yang sudah dipakai faskes ke SATUSEHAT, sehingga seluruh data terkirim otomatis dan lengkap setiap hari, tanpa input dobel dan tanpa ganti SIMRS. Faskes memantau kepatuhannya sendiri melalui satu dashboard, sementara penyediaan dan pemeliharaan sistemnya kami tangani.
