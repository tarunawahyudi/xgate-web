# TODO

Semua `TODO(isi)` dan `TODO(verifikasi)` dikumpulkan di sini (SPEC 15.3). Hampir semuanya cukup diisi di `src/config/site.ts`.

## Wajib sebelum live

- [ ] `site.whatsappNumber`: nomor WhatsApp asli, format `62xxxxxxxxxx`. Saat ini placeholder `62XXXXXXXXXXX`, jadi semua tombol WA belum berfungsi.
- [ ] Form: isi `.env` (dan environment variable di Vercel) sesuai `.env.example`, verifikasi domain `xgate.id` di Resend, lalu kirim satu isian percobaan.
- [ ] Form: ganti key uji Turnstile dengan key produksi. Key uji selalu lolos, jadi tidak menahan bot.
- [ ] TODO(verifikasi) `site.address`: pastikan ejaan "Penggarahan, Jakarta Selatan" (tampil di footer).
- [ ] TODO(isi) Nama badan hukum pengelola situs untuk Kebijakan Privasi dan Syarat & Ketentuan. Sekarang hanya tertulis "XGATE".
- [ ] TODO(verifikasi) Kebijakan Privasi dan Syarat & Ketentuan (`src/content/legal.ts`): tinjau oleh penasihat hukum. Teks merujuk UU 27/2022 (PDP) dan ditulis netral, tetapi belum diperiksa ahli hukum.
- [ ] TODO(verifikasi) Poin sanksi 2026 di section Regulasi (`src/content/regulation.ts`): belum ditautkan ke surat resmi penjatuhan sanksi. Sekarang dasar hukumnya ditautkan ke Permenkes 24/2022 Pasal 42 (PDF JDIH Kemenkes). Tambahkan tautan surat/edaran resmi bila sudah ada, atau lunakkan kalimatnya.
- [ ] Domain dan URL: pasang `xgate.id` di proyek Vercel dan pastikan kotak masuk `halo@xgate.id` aktif.

## TODO(isi): data dari pemilik produk

- [ ] `site.calendarUrl`: tautan booking (opsional).
- [ ] `site.founder.linkedin`: tombol LinkedIn baru tampil bila diisi.
- [ ] `site.googleSiteVerification`, `site.bingSiteVerification`, lalu kirim sitemap (lihat README).
- [ ] `site.analytics`: Plausible atau Umami (opsional).
- [ ] `site.pioneerSlotsFilled`: perbarui setiap ada mitra perintis baru (sekarang 0 dari 3).
- [ ] Nama produk final (`site.productName`, sekarang "XGATE").

## TODO(foto asli founder)

- [ ] Foto asli founder (`site.founder.photo`). Sementara memakai siluet bergaya brand yang jelas bukan foto asli.

## Keputusan yang perlu dikonfirmasi

- [ ] Tombol utama memakai biru `#1F4FD8` (brand-700), bukan biru logo `#2F6BF5`: teks putih di atas biru logo hanya 4.6:1, tipis di batas WCAG AA. Biru logo tetap dipakai di logo dan ikon.
- [ ] Konfirmasi isi layanan yang ditulis ulang di `src/content/landing.ts`: hasil akhir Tahap 1 (laporan audit, tabel pemetaan kode, berita acara go-live), pemetaan KFA/LOINC, dan klaim "data tidak disimpan di server kami".
- [ ] FAQ ke-10 ("bridging") ditambahkan di luar SPEC 7 untuk menangkap kata kunci "bridging SATUSEHAT". Hapus dari `src/content/faq.ts` bila tidak diinginkan.
- [ ] Foto stok dari Unsplash (4 foto, lihat `public/images/CREDITS.md`). Ganti dengan foto asli fasilitas mitra bila sudah ada izin.

## Catatan teknis

- First-load JS beranda sekitar 195 KB gzip, di atas target SPEC 90 KB. Sekitar 160 KB adalah runtime React 19 + Next.js App Router yang tidak bisa dipangkas tanpa meninggalkan Next; kode situs sendiri sekitar 30 KB. Lighthouse performa tetap 100 di desktop.
