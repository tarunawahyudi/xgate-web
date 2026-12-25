# SPEC — Website Marketing Gateway Integrasi SATUSEHAT

> Dokumen ini adalah instruksi lengkap untuk AI coding agent. Baca seluruh dokumen sebelum menulis kode.
> Kerjakan per milestone (bagian 16). Setelah setiap milestone, berhenti dan laporkan hasil untuk direview.

---

## 0. Ringkasan

Bangun **website marketing satu halaman (landing page) + beberapa halaman pendukung** untuk produk **gateway integrasi SIMRS ke Platform SATUSEHAT** milik Naluris.

- **Target pembaca:** CEO, direktur, owner, dan pimpinan rumah sakit serta klinik di Indonesia. Mereka **non-teknis**, sibuk, membaca dari ponsel (sering dari tautan WhatsApp), dan memutuskan berdasarkan **risiko, biaya, dan kepercayaan**.
- **Satu tujuan konversi:** pengunjung **menjadwalkan demo / cek kepatuhan gratis** atau **menghubungi via WhatsApp**.
- **Kesan yang harus muncul dalam 5 detik pertama:** "Ini tim yang paham dunia rumah sakit, solusinya tidak merepotkan, dan aman."

---

## 1. Identitas produk (semua dari konfigurasi)

Nama produk belum final. **Semua nama, kontak, dan tautan wajib diambil dari satu file konfigurasi** `src/config/site.ts`, sehingga ganti nama cukup di satu tempat.

```ts
export const site = {
  productName: "Simpul",                 // nama produk, bisa diganti
  parentBrand: "Naluris",                // brand induk
  tagline: "Integrasi SATUSEHAT tanpa ganti SIMRS",
  url: "https://xgate.id",               // URL kanonik produksi
  basePath: "",                           // isi hanya jika dideploy di subpath
  locale: "id_ID",
  whatsappNumber: "62XXXXXXXXXXX",       // ISI: format internasional tanpa +
  whatsappMessage: "Halo, saya dari [nama RS/klinik]. Saya ingin cek kepatuhan SATUSEHAT.",
  email: "halo@xgate.id",
  calendarUrl: "",                        // ISI: tautan Cal.com/Google Calendar booking (opsional)
  formEndpoint: "",                       // ISI: endpoint form (lihat bagian 11)
  founder: {
    name: "Taruna Wahyudi",
    role: "Pendiri & Lead Engineer",
    linkedin: "",                         // ISI
    photo: "/images/founder.avif",        // ISI: foto asli, bukan stok
  },
  parentUrl: "https://naluris.com",
} as const;
```

**Aturan penamaan (wajib):**
- Jangan pernah memakai "SATUSEHAT" sebagai nama produk atau di dalam logo. SATUSEHAT hanya boleh muncul sebagai **keterangan** ("integrasi SATUSEHAT", "terkirim ke SATUSEHAT").
- Jangan memakai logo, ilustrasi, atau elemen visual resmi SATUSEHAT / Kementerian Kesehatan.
- Halaman Syarat & Ketentuan wajib memuat disclaimer (dilepas dari footer atas keputusan pemilik): *"{productName} adalah produk {parentBrand} dan bukan bagian dari Kementerian Kesehatan Republik Indonesia. SATUSEHAT adalah platform milik Kementerian Kesehatan RI."*

---

## 2. Tech stack

| Kebutuhan | Pilihan |
| --- | --- |
| Framework | **Next.js** versi stabil terbaru, **App Router**, TypeScript strict |
| Styling | **Tailwind CSS** versi stabil terbaru, design tokens di CSS variables (bagian 5) |
| Rendering | **Static Site Generation**. Semua halaman pre-render saat build. Gunakan `output: "export"` jika form tidak butuh server; jika butuh route handler untuk form, gunakan SSG + satu route handler saja |
| Font | `next/font` (self-hosted, `display: swap`, subset `latin`) |
| Gambar | `next/image` + file AVIF/WebP lokal di `public/images` (jangan hotlink ke Unsplash/Pexels) |
| Ikon | `lucide-react` (import per ikon) + ikon SVG custom. **Dilarang emoji sebagai ikon** |
| Animasi | CSS (transition, keyframes, scroll-driven animations bila didukung) + `IntersectionObserver`. **Tanpa** library animasi berat (tanpa Framer Motion di bundle awal) |
| 3D (opsional) | `three` hanya untuk satu elemen dekoratif, **lazy-loaded** (bagian 9.3). Fallback SVG statis wajib |
| Lint/format | ESLint (config Next.js) + Prettier |
| Test | Playwright: smoke test semua halaman, cek tidak ada error console, cek tautan WA/CTA |
| Audit | Lighthouse CI (`@lhci/cli`) di mobile dan desktop |

Tidak ada CMS, tidak ada database. Konten disimpan sebagai data TypeScript di `src/content/` agar mudah diedit.

---

## 3. Struktur halaman

| Route | Isi |
| --- | --- |
| `/` | Landing page utama (bagian 7) |
| `/terima-kasih` | Halaman setelah form terkirim: konfirmasi, langkah berikutnya, tombol WA. `noindex` |
| `/kebijakan-privasi` | Kebijakan privasi singkat terkait data formulir (sesuai UU PDP) |
| `/syarat-ketentuan` | Syarat penggunaan situs singkat |
| `not-found` | Halaman 404 custom dengan karakter brand (garis EKG yang "flatline" lalu kembali berdetak) dan tautan kembali |

Situs dideploy di root domain `xgate.id`, dan tetap bisa dideploy di **subpath** melalui `basePath` dari konfigurasi.

---

## 4. Konsep desain — WAJIB punya karakter, BUKAN "AI slop"

### 4.1 Konsep besar: **"Denyut Data"**

Seluruh identitas visual dibangun dari satu metafora: **detak jantung (EKG) yang berubah menjadi aliran data.** Garis EKG adalah bahasa visual paling universal di dunia kesehatan; di situs ini garis itu **mengalir dari "SIMRS", melewati "simpul" (titik penghubung), lalu tiba di "SATUSEHAT"**. Inilah cerita produknya: data rumah sakit "hidup" dan terkirim terus-menerus.

Elemen khas yang harus konsisten dipakai di seluruh halaman:

1. **Garis denyut (pulse line).** Garis EKG tipis berwarna hijau yang menjadi pemisah antar-section, penghubung antar-langkah di "Cara Kerja", dan animasi di hero. Saat discroll, garis "berdetak" sekali (animasi stroke-dashoffset), lalu diam. Hormati `prefers-reduced-motion`.
2. **Kertas EKG (grid medis).** Latar section tertentu memakai grid halus ala kertas EKG (kotak kecil 4px + kotak besar 20px, warna hijau sangat pudar, opacity rendah) sebagai tekstur. Dibuat dengan CSS `background-image` (tanpa file gambar).
3. **Gelang pasien (patient wristband) sebagai label.** Label kecil/eyebrow di atas judul section berbentuk seperti gelang identitas pasien: pil memanjang dengan "kancing" bulat di ujung kiri, teks monospace kecil, contoh: `● MODUL 01 · PENDAFTARAN`.
4. **Kartu "status pasien" / chart medis.** Kartu informasi bergaya papan klip rekam medis: header tipis dengan teks monospace (misalnya `NO. REG: 26-00123`), garis pemisah putus-putus, dan chip status berwarna (Terkirim / Tertahan / Gagal) seperti kode triase.
5. **Angka monospace untuk data.** Semua angka, kode (ICD-10, KFA), dan persentase ditulis dengan font monospace agar terasa "klinis dan presisi".
6. **Simpul (knot/node).** Titik bulat bercincin yang berdenyut halus (pulse ring) dipakai sebagai penanda titik koneksi, bullet, dan elemen logo.

### 4.2 Daftar larangan anti-"AI slop" (wajib dipatuhi)

- ❌ Gradasi ungu–biru generik, blob abstrak acak, mesh gradient tanpa makna.
- ❌ Hero terpusat dengan judul + dua tombol + gambar dashboard miring tanpa konteks, seperti template SaaS pada umumnya.
- ❌ Tiga kartu fitur identik berjajar dengan ikon di atas, judul, dan teks dua baris. Gunakan **bento grid** dengan ukuran kartu bervariasi dan isi visual berbeda di tiap kartu.
- ❌ Emoji sebagai ikon. Ilustrasi kartun orang generik. Foto stok "dokter tersenyum memegang stetoskop menatap kamera" sebagai hero.
- ✅ Setiap section harus punya **satu elemen visual unik** yang berbeda dari section lain, tapi tetap memakai bahasa visual "Denyut Data".

### 4.3 Referensi rasa (bukan untuk ditiru)
Rasa yang dituju: produk health-tech modern yang tenang, bersih, dan presisi — seperti gabungan **papan klip rekam medis + monitor pasien + produk SaaS premium**. Bukan rasa "startup crypto", bukan rasa "brosur rumah sakit lama".

---

## 5. Design tokens

### 5.1 Warna (hijau kesehatan yang segar)

Definisikan sebagai CSS variables dan petakan ke Tailwind theme.

| Token | Hex | Pemakaian |
| --- | --- | --- |
| `--green-950` | `#022C22` | Teks paling gelap, latar section gelap |
| `--green-900` | `#052E25` | Judul utama |
| `--green-800` | `#064E3B` | Latar kartu gelap, CTA section |
| `--green-700` | `#047857` | Hover tombol, teks tautan |
| `--green-600` | `#059669` | **Warna utama** (tombol, ikon aktif) |
| `--green-500` | `#10B981` | Gradasi, garis denyut |
| `--green-400` | `#34D399` | Highlight, progress bar |
| `--mint-300` | `#6EE7B7` | Aksen di latar gelap |
| `--mint-100` | `#D1FAE5` | Chip, latar ikon |
| `--mint-50` | `#ECFDF5` | Latar section lembut |
| `--teal-500` | `#14B8A6` | Akhir gradasi teks, aksen sekunder |
| `--paper` | `#F7FBF9` | Latar "kertas klinis" (off-white kehijauan) |
| `--ink` | `#0B2A22` | Teks isi utama |
| `--ink-muted` | `#46655C` | Teks sekunder |
| `--line` | `#DCEFE6` | Border, garis pemisah |
| `--status-ok` | `#16A34A` | Status terkirim |
| `--status-held` | `#D97706` | Status tertahan (amber) |
| `--status-fail` | `#DC2626` | Status gagal |

Gradasi yang diizinkan (hanya ini, agar konsisten):
- `--grad-primary`: `linear-gradient(135deg, #10B981 0%, #059669 55%, #047857 100%)` — tombol utama, ikon logo.
- `--grad-text`: `linear-gradient(90deg, #059669, #10B981 50%, #14B8A6)` — maksimal **satu frasa per section** untuk penekanan.
- `--grad-deep`: `linear-gradient(135deg, #022C22, #064E3B 55%, #047857)` — section gelap (kepatuhan, CTA akhir).
- `--glow`: radial gradient hijau transparan sebagai pendaran latar di sudut section (maksimal 2 per section, opacity ≤ 0.35).

Kontras: semua kombinasi teks/latar **wajib lulus WCAG AA** (4.5:1 teks normal, 3:1 teks besar). Teks di atas hijau 500/600 selalu putih dan tebal.

### 5.2 Tipografi

| Peran | Font | Catatan |
| --- | --- | --- |
| Display / judul | **Plus Jakarta Sans** (700–800) | Font buatan Indonesia, memberi karakter lokal |
| Aksen judul (opsional, 1–2 kata per judul) | **Instrument Serif** italic | Untuk kesan manusiawi/elegan, misalnya kata *"tanpa ganti SIMRS"* |
| Teks isi | Plus Jakarta Sans (400–500) | 17–18px desktop, 16px mobile, line-height 1.6–1.7 |
| Data, kode, angka, label wristband | **JetBrains Mono** (400–500) | Angka, ICD-10, persentase, nomor registrasi |

Skala: gunakan `clamp()` untuk judul (H1 sekitar 36px mobile → 60px desktop). Maksimal 3 keluarga font, subset latin, preload hanya font judul dan isi.

### 5.3 Bentuk, bayangan, jarak
- Radius: 12px (kontrol), 20px (kartu), 28px (panel besar), pill untuk chip.
- Bayangan lembut berwarna hijau gelap transparan (bukan abu-abu hitam), contoh `0 20px 50px -20px rgba(6,78,59,.25)`.
- Ritme vertikal section: 96–128px desktop, 64–80px mobile.
- Lebar konten maksimum 1200px; teks paragraf maksimum ±65 karakter per baris.

---

## 6. Pedoman copywriting

- **Bahasa Indonesia** yang hangat, lugas, dan berwibawa. Gunakan sapaan **"Anda"**.
- **Non-teknis.** Bicara soal hasil, risiko, dan kenyamanan, bukan soal teknologi. Istilah teknis (FHIR, API, KFA, LOINC) hanya boleh muncul di FAQ atau catatan kecil, selalu dengan penjelasan awam.
- Kalimat pendek. Satu ide per kalimat. Judul maksimal ±10 kata.
- Fokus pada apa yang dipedulikan pimpinan faskes: **sanksi dan akreditasi, beban kerja staf, biaya dan waktu, keamanan data pasien, tidak mengganggu pelayanan.**
- **Semua klaim harus jujur.** Jangan menambah angka, klien, sertifikasi, atau penghargaan yang tidak disebutkan di dokumen ini.
- Fakta regulasi wajib diberi tautan ke sumber resmi (bagian 7, section 4). Agent **tidak boleh mengarang** nomor peraturan, tanggal, atau angka. Jika ragu, tulis kalimat tanpa angka dan tandai `TODO(verifikasi)` di laporan.

Copy di bagian 7 adalah **copy final**. Boleh dipoles sedikit agar pas di layout, tetapi makna dan nadanya harus tetap.

---

## 7. Section per section (landing page `/`)

Urutan section di bawah ini wajib. Setiap section punya `id` untuk tautan jangkar.

### 7.0 Header
- **Desktop:** logo (bagian 9.1) + nama produk + teks kecil "oleh Naluris"; tautan jangkar: *Cara Kerja · Manfaat · Keamanan · FAQ*; tombol utama **"Jadwalkan Demo"**.
- Header transparan di atas hero, berubah menjadi latar putih semi-transparan dengan blur dan border tipis setelah discroll.
- **Mobile:** logo + tombol menu. Menu terbuka sebagai **bottom sheet** (bukan dropdown) dengan sudut atas membulat, handle bar, dan tautan berukuran besar, terasa seperti aplikasi native.

### 7.1 Hero — `#beranda`
**Eyebrow (wristband):** `● INTEGRASI SATUSEHAT · RUMAH SAKIT & KLINIK`

**H1:** Data rumah sakit Anda terkirim lengkap ke SATUSEHAT. *Tanpa ganti SIMRS.*
(frasa terakhir memakai Instrument Serif italic atau `--grad-text`)

**Subjudul:** Kami menghubungkan SIMRS yang sudah Anda pakai ke SATUSEHAT, termasuk IGD dan rawat inap. Staf berhenti mengetik ulang data, dan Anda bisa memantau kepatuhan setiap hari.

**CTA utama:** Jadwalkan Demo Gratis
**CTA kedua:** Tanya via WhatsApp

**Tiga jaminan kecil (dengan ikon centang dalam simpul):**
- SIMRS Anda tidak diubah
- Data pasien tetap di rumah sakit
- Berjalan dalam 8–10 minggu

**Visual kanan (desktop) / bawah (mobile):** "Monitor Kepatuhan" — kartu besar bergaya monitor pasien:
- Header: `MONITOR KEPATUHAN · HARI INI` (monospace) + titik hijau berdenyut "LIVE".
- Angka besar `97%` dalam cincin progres + teks "kunjungan terkirim ke SATUSEHAT".
- **Garis EKG beranimasi** melintasi kartu (SVG, stroke animation), lalu berubah menjadi deretan titik data kecil yang bergerak ke kanan.
- Empat baris modul dengan progress bar: Pendaftaran 99%, Diagnosis 97%, Obat 94%, Laboratorium 95%.
- Satu baris peringatan amber: "31 data tertahan · NIK pasien belum diisi" + tombol kecil "Perbaiki".
- Kartu kecil melayang (toast) di luar panel: "✓ Terkirim otomatis · Kunjungan REG-26-00123" (centang memakai ikon SVG, bukan emoji).
- Semua angka diberi label kecil "Ilustrasi" di pojok agar tidak dianggap klaim.

Latar hero: `--paper` + grid kertas EKG sangat halus + dua `--glow` di sudut.

### 7.2 Untuk siapa (trust strip, pengganti logo klien)
Baris chip horizontal (scroll-snap di mobile):
> Dirancang untuk: **Rumah Sakit Swasta** · **RSUD** · **Klinik Utama** · **Klinik Pratama** · **Laboratorium**

Di bawahnya satu kalimat kecil: *"Bekerja dengan SIMRS lama, SIMRS buatan sendiri, maupun SIMRS yang vendornya sudah tidak aktif."*

### 7.3 Masalah — `#masalah`
**Eyebrow:** `● DIAGNOSIS AWAL`
**H2:** Apakah ini terjadi di rumah sakit Anda?

Empat kartu bergaya **lembar diagnosis** (papan klip), masing-masing dengan "kode gejala" monospace di pojok:

1. `GEJALA 01` — **Sudah terhubung, tapi status masih merah.** Koneksi ke SATUSEHAT ada, tetapi data yang terkirim jauh dari lengkap.
2. `GEJALA 02` — **IGD dan rawat inap tertinggal.** Rawat jalan terkirim, sementara layanan yang paling sibuk justru tidak ikut terkirim.
3. `GEJALA 03` — **Staf mengetik ulang setiap hari.** Petugas rekam medis menyalin data ke aplikasi lain, waktu habis, data tetap tertinggal.
4. `GEJALA 04` — **Vendor SIMRS sulit diandalkan.** Lambat, mahal, atau sudah tidak aktif, sementara tenggat kepatuhan terus berjalan.

Penutup: **"Satu saja dari gejala ini cukup menjadi alasan untuk bicara dengan kami."**

Desktop: grid 2×2 dengan satu kartu sedikit lebih menonjol. Mobile: carousel geser horizontal (scroll-snap) dengan indikator titik, terasa seperti aplikasi.

### 7.4 Konteks regulasi — `#regulasi`
Pita lebar berlatar `--grad-deep` dengan garis EKG putih tipis di latar.

**Eyebrow:** `● CATATAN REGULASI`
**H2:** Kepatuhan SATUSEHAT kini diawasi lebih ketat.

**Isi (tiga poin pendek, masing-masing dengan tautan "Lihat sumber"):**
- Setiap fasilitas pelayanan kesehatan wajib menyelenggarakan rekam medis elektronik yang terhubung dengan SATUSEHAT.
- Pada 2026, Kementerian Kesehatan menjatuhkan sanksi administratif kepada rumah sakit yang datanya belum terkirim lengkap.
- Kelengkapan data turut berpengaruh pada penilaian akreditasi.

**Penutup:** Kabar baiknya: Anda tidak perlu mengganti sistem untuk memenuhinya.

**Instruksi untuk agent:** tautkan setiap poin ke sumber resmi (jdih.kemkes.go.id, kemkes.go.id, keslan.kemkes.go.id). Simpan tautan di `src/content/regulation.ts`. **Jangan menulis angka jumlah rumah sakit, nomor surat, atau tanggal** kecuali sudah diverifikasi dan disertai tautan resmi. Tandai `TODO(verifikasi)` jika belum yakin. Nada informatif, bukan menakut-nakuti.

### 7.5 Cara kerja — `#cara-kerja`
**Eyebrow:** `● ALUR KERJA`
**H2:** Tiga langkah. Tanpa mengganggu pelayanan.

Tiga langkah yang **dihubungkan oleh garis denyut** (horizontal di desktop, vertikal di mobile). Saat section masuk layar, garis berdetak dan mengalir dari langkah 1 ke 3.

1. **Kami membaca data dari SIMRS Anda.** Hanya membaca, tidak pernah mengubah apa pun di sistem Anda.
2. **Data dirapikan sesuai standar nasional.** Diagnosis, obat, dan hasil lab dicocokkan dengan kode yang diminta SATUSEHAT.
3. **Terkirim otomatis, setiap hari.** Jika ada yang gagal, sistem mencoba lagi dan memberi tahu tim Anda apa yang perlu diperbaiki.

Visual: tiga ikon besar custom (SVG): (1) monitor SIMRS, (2) simpul bercincin dengan garis masuk-keluar, (3) awan/server nasional dengan tanda centang. Gaya garis (line icon) tebal 1.75px, warna hijau.

Catatan kecil di bawah (font kecil, ikon gembok): *SIMRS tidak diubah. Data tidak keluar dari rumah sakit, kecuali yang dikirim ke SATUSEHAT.*

### 7.6 Demo — `#demo`
**Eyebrow:** `● LIHAT LANGSUNG`
**H2:** Lihat cara kerjanya dalam 3 menit.

**Subjudul:** Dari pasien mendaftar sampai datanya tercatat di SATUSEHAT, tanpa ada yang mengetik ulang.

Komponen video dengan **pola facade**: tampilkan poster (gambar) + tombol play besar; iframe/video baru dimuat saat diklik. Sumber video dari konfigurasi (`demoVideoUrl`, YouTube atau file MP4). Jika belum ada video, tampilkan **"demo interaktif mini"**: simulasi tiga langkah (pasien didaftarkan → data dikirim → status berubah menjadi Terkirim) dengan tombol "Putar simulasi" yang menganimasikan kartu status. Simulasi dibuat dengan CSS/JS ringan.

CTA di bawah: **"Mau lihat dengan data rumah sakit Anda? Jadwalkan demo."**

### 7.7 Manfaat untuk pimpinan — `#manfaat`
**Eyebrow:** `● HASIL YANG ANDA DAPAT`
**H2:** Yang berubah setelah terintegrasi.

**Bento grid** (ukuran kartu bervariasi, isi visual berbeda di tiap kartu):

1. **(kartu besar) Tenang menghadapi akreditasi dan pengawasan.** Laporan kepatuhan bulanan siap Anda tunjukkan kapan saja. — Visual: dokumen laporan mini dengan grafik garis hijau naik.
2. **Staf kembali ke pekerjaan utamanya.** Tidak ada lagi jam habis untuk mengetik ulang data. — Visual: ikon jam dengan panah kembali, teks monospace "INPUT DOBEL: 0".
3. **Semua layanan ikut terkirim.** Rawat jalan, IGD, rawat inap, obat, dan laboratorium. — Visual: lima chip modul tersusun seperti gelang pasien.
4. **Tahu persis apa yang perlu diperbaiki.** Data yang tertahan muncul lengkap dengan alasannya, misalnya NIK pasien belum diisi. — Visual: mini list status dengan chip amber.
5. **Investasi lebih kecil dari ganti SIMRS.** Sistem yang sudah dipakai staf tetap berjalan. Tidak ada pelatihan ulang besar-besaran. — Visual: dua kolom perbandingan sederhana.
6. **(kartu lebar) Didampingi, bukan ditinggal.** Kami memantau kiriman setiap hari dan menyesuaikan jika aturan berubah. — Visual: foto tim/engineer bekerja (aset bagian 9.2) dengan overlay hijau.

### 7.8 Sebelum vs sesudah
**H2:** Bedanya terasa sejak minggu pertama.
   
Komponen perbandingan dua kolom bergaya **dua lembar rekam medis berdampingan**: kiri "Sebelum" (abu-abu, tanda silang halus), kanan "Sesudah" (hijau, tanda centang). Di mobile: toggle tab "Sebelum / Sesudah" (segmented control ala iOS).

| Sebelum | Sesudah |
| --- | --- |
| Staf mengetik ulang data setiap hari | Data terkirim otomatis dari SIMRS |
| IGD dan rawat inap sering tertinggal | Semua layanan ikut terkirim |
| Tidak tahu data mana yang gagal | Daftar data tertahan beserta alasannya |
| Panik menjelang akreditasi | Laporan kepatuhan siap setiap bulan |
| Bergantung pada vendor SIMRS | Ada tim yang memantau setiap hari |

### 7.9 Keamanan data — `#keamanan`
**Eyebrow:** `● PERLINDUNGAN DATA PASIEN`
**H2:** Data pasien adalah amanah. Kami memperlakukannya begitu.

Latar putih dengan **ilustrasi brankas/perisai custom** (SVG/CSS 3D ringan, bagian 9.3) di satu sisi, dan empat poin di sisi lain:

- **Hanya membaca.** Kami tidak bisa mengubah atau menghapus data di SIMRS Anda.
- **Data tetap di rumah sakit.** Sistem dipasang di server Anda sendiri. Satu-satunya tujuan kiriman adalah SATUSEHAT.
- **Akses terbatas dan tercatat.** Setiap akses melalui jalur aman dan tercatat lengkap.
- **Perjanjian sesuai UU Pelindungan Data Pribadi.** Hak dan kewajiban kedua pihak tertulis jelas sejak awal.

### 7.10 Proses kerja sama — `#proses`
**Eyebrow:** `● TAHAPAN`
**H2:** Dari obrolan pertama sampai berjalan.

Timeline 5 tahap yang tersambung garis denyut (horizontal di desktop, vertikal di mobile), masing-masing dengan durasi monospace:

1. **Cek kepatuhan gratis** · `30 MENIT` — Kita lihat bersama posisi kepatuhan rumah sakit Anda saat ini.
2. **Audit sistem & data** · `1–2 MINGGU` — Kami memeriksa SIMRS dan kualitas data, lalu memberi laporan yang jelas.
3. **Proposal & kesepakatan** · `±1 MINGGU` — Ruang lingkup, jadwal, dan biaya yang pasti. Tanpa biaya tersembunyi.
4. **Implementasi** · `8–10 MINGGU` — Pemasangan, pencocokan data, uji coba, lalu berjalan bertahap.
5. **Pendampingan bulanan** · `BERKELANJUTAN` — Pemantauan harian, perbaikan, dan laporan rutin.

### 7.11 Program Mitra Perintis — `#mitra-perintis`
Kartu menonjol berlatar `--grad-deep`, dengan elemen "gelang pasien" bertuliskan `● KUOTA TERBATAS · 3 FASKES`.

**H2:** Program Mitra Perintis
**Isi:** Untuk tiga fasilitas kesehatan pertama, kami memberikan **audit gratis** dan **harga khusus**. Sebagai gantinya, kami meminta izin menjadikan hasilnya sebagai studi kasus.
**CTA:** Daftar Jadi Mitra Perintis

(Section ini menggantikan testimoni. **Jangan menambahkan testimoni apa pun.**)

### 7.12 Tentang tim — `#tentang`
**Eyebrow:** `● DI BALIK LAYAR`
**H2:** Dipegang langsung oleh engineer berpengalaman.

Layout: foto founder (dari konfigurasi, berbingkai bergaya kartu ID tenaga kesehatan dengan "lanyard" dekoratif CSS) + teks:

> {founder.name} adalah {founder.role} di {parentBrand}. Berpengalaman membangun arsitektur sistem di industri keuangan yang diatur ketat dan sistem informasi pelayanan publik. Setiap implementasi ditangani langsung, sehingga Anda selalu tahu siapa yang bertanggung jawab.

Tautan: LinkedIn (dari konfigurasi). **Jangan menambahkan klaim pengalaman lain di luar teks ini.**

### 7.13 FAQ — `#faq`
**Eyebrow:** `● PERTANYAAN UMUM`
**H2:** Yang sering ditanyakan pimpinan faskes.

Akordeon dengan elemen native `<details>/<summary>` (aksesibel, tanpa JS), animasi buka-tutup halus. Konten di `src/content/faq.ts` dan dipakai juga untuk JSON-LD `FAQPage`.

1. **Apakah kami harus mengganti SIMRS?**
   Tidak. Kami bekerja dengan SIMRS yang sudah Anda pakai, termasuk SIMRS lama atau buatan sendiri. Staf tetap bekerja seperti biasa.
2. **SIMRS kami buatan vendor yang sudah tidak aktif. Apakah bisa?**
   Bisa. Kami hanya membutuhkan akses baca ke data SIMRS. Kondisi ini justru yang paling sering kami tangani.
3. **Berapa lama sampai berjalan?**
   Umumnya 8–10 minggu sejak akses diberikan, tergantung kondisi sistem dan data. Kami menjalankannya bertahap agar pelayanan tidak terganggu.
4. **Berapa biayanya?**
   Biaya bergantung pada kondisi SIMRS dan layanan yang ingin dikirim. Karena itu kami mulai dengan cek kepatuhan gratis, lalu memberikan penawaran yang pasti dan tertulis.
5. **Apakah data pasien aman?**
   Sistem kami hanya membaca data, dipasang di server rumah sakit, dan aksesnya tercatat. Semua tertuang dalam perjanjian pemrosesan data sesuai UU Pelindungan Data Pribadi.
6. **Bagaimana jika aturan SATUSEHAT berubah?**
   Dalam layanan pendampingan bulanan, kami memantau perubahan dan menyesuaikan sistem agar kiriman tetap sesuai.
7. **Apakah bisa untuk klinik?**
   Bisa. Selain rumah sakit, kami juga melayani klinik utama, klinik pratama, dan laboratorium.
8. **Apa yang perlu kami siapkan?**
   Satu server atau komputer di jaringan rumah sakit, akses baca ke database SIMRS, akun SATUSEHAT fasilitas Anda, dan satu orang penghubung dari tim Anda.
9. **Kalau ada data yang gagal terkirim, siapa yang memperbaiki?**
   Kesalahan sistem kami tangani. Jika penyebabnya data yang belum lengkap di SIMRS, misalnya NIK pasien kosong, kami tunjukkan daftar lengkapnya agar petugas Anda bisa melengkapinya dengan mudah.

### 7.14 CTA penutup — `#kontak`
Section berlatar `--grad-deep` dengan garis EKG besar yang beranimasi pelan di latar dan grid kertas EKG transparan.

**H2:** Ketahui posisi kepatuhan rumah sakit Anda dalam 30 menit.
**Subjudul:** Gratis, tanpa komitmen. Anda akan tahu apa yang sudah aman, apa yang tertinggal, dan langkah perbaikannya.

Dua jalur berdampingan:
- **Formulir singkat** (kartu putih): Nama · Jabatan · Nama RS/Klinik · Kota · Nomor WhatsApp · (opsional) SIMRS yang dipakai. Tombol: **"Jadwalkan Cek Gratis"**. Di bawah tombol: *"Kami menghubungi Anda dalam 1 hari kerja."* + tautan kebijakan privasi.
- **Jalur cepat:** tombol besar **"Chat via WhatsApp"** dan (jika `calendarUrl` diisi) **"Pilih Jadwal Sendiri"**.

### 7.15 Footer
- Logo + tagline + "Sebuah produk {parentBrand}" (tautan ke naluris.com).
- Kolom tautan: Cara Kerja, Manfaat, Keamanan, FAQ, Kebijakan Privasi, Syarat & Ketentuan.
- Kontak: email, WhatsApp.
- Hak cipta dengan tahun otomatis.

### 7.16 Elemen global
- **Mobile bottom action bar** (hanya < 768px): bar menempel di bawah layar, berlatar putih blur, dengan dua tombol: **"WhatsApp"** (ikon) dan **"Jadwalkan Demo"** (utama). Muncul setelah hero terlewati, mengikuti `env(safe-area-inset-bottom)`. Ini membuat situs terasa seperti aplikasi.
- **Tombol WhatsApp melayang** (hanya desktop) di pojok kanan bawah dengan pesan otomatis dari konfigurasi.
- **Pemisah section:** garis denyut tipis (bagian 4.1).
- **Scroll progress** sangat tipis di atas header berbentuk garis hijau (opsional, CSS scroll-driven animation).

---

## 8. Mobile-first, terasa seperti aplikasi native

- Desain dan uji pertama kali di lebar **375px** dan **390px**, lalu ke atas (768, 1024, 1280, 1440).
- Target sentuh minimal **44×44px**. Jarak antar tombol cukup.
- Carousel memakai **CSS scroll-snap** (tanpa library), dengan indikator titik dan sedikit "peek" kartu berikutnya.
- Komponen ala aplikasi: bottom sheet untuk menu, segmented control untuk Sebelum/Sesudah, bottom action bar, kartu dengan sudut membulat besar, umpan balik saat ditekan (`active:scale-[0.98]`).
- Hormati `env(safe-area-inset-*)`, gunakan `viewport-fit=cover`, set `theme-color` hijau.
- Tidak ada interaksi yang hanya bergantung pada hover.
- Sediakan **Web App Manifest** (nama, ikon, warna tema) agar bisa ditambahkan ke layar utama. Tidak perlu service worker.
- Hormati `prefers-reduced-motion`: matikan animasi denyut berulang dan animasi masuk.

---

## 9. Aset visual

### 9.1 Logo (custom, SVG)
Buat logo SVG custom (bukan font ikon, bukan gambar dari internet):
- **Simbol:** dua titik (simpul) yang dihubungkan oleh garis yang membentuk satu **puncak denyut EKG** di tengahnya, dan keseluruhan bentuk tersusun di dalam kotak membulat bergradasi `--grad-primary`. Garis putih tebal, ujung membulat.
- **Wordmark:** nama produk dengan Plus Jakarta Sans 800, warna `--green-900`, letter-spacing sedikit rapat; sub-teks "oleh Naluris" kecil.
- Sediakan varian: lengkap (simbol + wordmark), simbol saja, versi putih untuk latar gelap.
- Turunkan menjadi: `favicon.ico`, `icon.svg`, `apple-icon.png` (180px), ikon manifest 192/512px (termasuk versi maskable).

### 9.2 Foto (cari dari situs stok gratis, lalu unduh dan optimalkan)
Sumber: **Unsplash, Pexels, Pixabay** (lisensi bebas pakai komersial). Prioritaskan foto dengan konteks **Asia Tenggara/Indonesia** (tenaga kesehatan Indonesia, perawat berhijab, ruang rumah sakit Indonesia).

| Aset | Dipakai di | Kata kunci pencarian (coba beberapa) |
| --- | --- | --- |
| Petugas rekam medis/admin RS di depan komputer | Section Masalah (kartu "Staf mengetik ulang") | `hospital admin computer asian`, `medical records staff`, `nurse computer indonesia` |
| Perawat berhijab di nurse station | Manfaat (kartu "Staf kembali ke pekerjaan utamanya") | `hijab nurse hospital`, `indonesian nurse`, `muslim nurse station` |
| Dokter/pimpinan RS sedang rapat atau melihat tablet | Manfaat (kartu akreditasi) atau CTA | `hospital director meeting`, `doctor tablet asian`, `healthcare management meeting` |
| Koridor/lobi rumah sakit modern yang terang | Latar section Regulasi atau Proses (dengan overlay hijau) | `modern hospital corridor`, `hospital lobby bright` |
| IGD / brankar bergerak (blur gerak, tanpa wajah pasien jelas) | Kartu "IGD dan rawat inap tertinggal" | `emergency room hospital motion`, `hospital stretcher blur` |
| Engineer/tim IT bekerja di depan layar | Manfaat (kartu "Didampingi") | `software engineer monitor`, `it support team office asian` |
| Ruang server/rak server | Keamanan (pendamping ilustrasi) | `server room`, `data center green light` |
| Tangan tenaga kesehatan memegang tablet dengan grafik | Demo poster (jika belum ada video) | `doctor hand tablet chart` |

**Aturan foto:**
- Minimal **6–8 foto**. Semua diunduh ke `public/images/`, dikonversi ke **AVIF + WebP**, diberi ukuran responsif, dan dikompresi (target < 120 KB per foto pada lebar 1200px).
- Terapkan **perlakuan warna seragam** agar menyatu dengan brand: overlay gradasi hijau tipis dan sedikit desaturasi melalui CSS, bukan editan berbeda-beda.
- **Dilarang:** foto dengan logo/nama rumah sakit nyata, wajah pasien yang jelas terlihat dalam kondisi sakit, foto berpose stok yang berlebihan, watermark.
- Catat setiap foto di `public/images/CREDITS.md` (nama file, fotografer, URL sumber, lisensi).
- `alt` deskriptif dalam Bahasa Indonesia untuk setiap foto.
- Foto founder **tidak** diambil dari stok. Pakai placeholder netral (siluet ilustrasi bergaya brand) dan tandai `TODO(foto asli founder)`.

### 9.3 Ilustrasi dan elemen 3D
Utamakan **SVG/CSS custom** (ringan, tajam, dan tidak merusak skor Lighthouse):

1. **Garis denyut (EKG) animasi** — SVG path dengan animasi `stroke-dashoffset`; dipakai di hero, pemisah section, Cara Kerja, CTA, 404.
2. **Monitor Kepatuhan (hero)** — komponen HTML/CSS (bukan gambar) agar tajam dan ringan.
3. **Ikon langkah Cara Kerja** — tiga ikon line-art custom (SIMRS, simpul, server nasional).
4. **Perisai/brankas data (Keamanan)** — ilustrasi **CSS 3D/isometrik** (lapisan kartu bertumpuk dengan `transform: perspective() rotateX() rotateY()`) berisi ikon gembok dan baris data tersamar (`3201 •••• •••• 0001`).
5. **Jaringan simpul (opsional, dekoratif)** — titik-titik terhubung yang membentuk **tanda palang kesehatan (+)** atau bentuk hati, berdenyut pelan. Implementasi:
   - **Default:** SVG/CSS statis + animasi ringan.
   - **Peningkatan opsional dengan Three.js:** hanya di desktop (≥ 1024px), hanya jika `prefers-reduced-motion` tidak aktif, dimuat dengan `dynamic import` setelah halaman idle (`requestIdleCallback`) dan saat elemen terlihat, **tidak pernah menjadi elemen LCP**, ukuran chunk ≤ 150 KB gz, dan fallback SVG selalu dirender di server. Jika skor Performance turun di bawah 100, **hapus versi Three.js** dan pakai fallback.
6. **Tekstur kertas EKG** — CSS `background-image` murni.
7. **Gambar Open Graph** — 1200×630, dibuat saat build (statis): logo, headline singkat, garis denyut, latar `--grad-deep`.

Boleh mengunduh ilustrasi/ikon tambahan dari sumber berlisensi bebas (misalnya unDraw, Lucide, Tabler) **asalkan** warnanya disesuaikan ke palet dan tetap sesuai konsep "Denyut Data". Catat di `CREDITS.md`.

---

## 10. SEO

### 10.1 Teknis
- Metadata lengkap melalui Metadata API Next.js: `title`, `description`, `canonical`, `openGraph`, `twitter`, `robots`, `alternates`, `metadataBase` dari konfigurasi.
- `lang="id"` pada `<html>`.
- Title halaman utama: **"Integrasi SATUSEHAT Tanpa Ganti SIMRS | {productName} oleh Naluris"** (≤ 60 karakter jika memungkinkan; sesuaikan).
- Meta description (≤ 155 karakter): **"Kirim data SIMRS rumah sakit dan klinik ke SATUSEHAT secara otomatis, termasuk IGD dan rawat inap. Tanpa ganti SIMRS. Cek kepatuhan gratis."**
- `sitemap.xml` dan `robots.txt` (melalui `app/sitemap.ts` dan `app/robots.ts`), `/terima-kasih` di-`noindex`.
- **Structured data (JSON-LD):**
  - `Organization` (Naluris, logo, kontak, URL).
  - `Service` atau `SoftwareApplication` untuk produk (nama, deskripsi, `areaServed: Indonesia`, `provider: Naluris`, kategori layanan kesehatan/integrasi data).
  - `FAQPage` dari data FAQ (harus identik dengan teks yang terlihat).
  - `BreadcrumbList` untuk halaman pendukung.
  - Validasi semua dengan Rich Results Test / Schema validator. **Jangan** menambahkan `aggregateRating` atau `review`.
- Struktur heading benar: **satu `<h1>`**, `<h2>` per section, `<h3>` di dalam kartu. Gunakan elemen semantik (`header`, `nav`, `main`, `section` dengan `aria-labelledby`, `footer`).
- Semua gambar punya `alt`, `width`, `height`.
- Tautan internal jangkar dan tautan eksternal sumber regulasi (`rel="noopener"`).

### 10.2 Konten & kata kunci
Kata kunci utama yang harus muncul **secara alami** (tanpa keyword stuffing) di judul, subjudul, FAQ, dan teks:
- integrasi SATUSEHAT
- bridging SATUSEHAT
- integrasi SIMRS SATUSEHAT
- rekam medis elektronik SATUSEHAT
- vendor integrasi SATUSEHAT
- integrasi SATUSEHAT rumah sakit
- integrasi SATUSEHAT klinik
- kepatuhan SATUSEHAT

Siapkan struktur agar mudah menambah artikel blog di fase berikutnya (`/artikel/[slug]` dengan MDX), tetapi **tidak perlu mengisi artikel** di proyek ini.

### 10.3 Bing & Google
- Siapkan tempat untuk meta verifikasi Google Search Console dan Bing Webmaster Tools di konfigurasi (`googleSiteVerification`, `bingSiteVerification`).
- Dokumentasikan di README cara submit sitemap ke kedua layanan.

---

## 11. Formulir & konversi

- Form di section CTA: validasi di sisi klien (HTML5 + pesan error inline yang jelas dalam Bahasa Indonesia), field wajib ditandai, format nomor WA divalidasi.
- Pengiriman form: ke `formEndpoint` dari konfigurasi (misalnya Formspree, Web3Forms, atau route handler Next.js yang mengirim email lewat penyedia email). Tulis adapter kecil agar penyedia bisa diganti. Setelah sukses, arahkan ke `/terima-kasih`.
- **Fallback:** jika `formEndpoint` kosong, tombol kirim membuka WhatsApp dengan pesan terformat berisi isian form.
- Proteksi spam ringan: honeypot field + batas waktu minimal pengisian. Tanpa reCAPTCHA (berat dan mengganggu skor).
- Semua tombol CTA memakai satu komponen `CtaButton` dengan atribut `data-cta` untuk pelacakan.
- Analitik: dukung **Plausible** atau **Umami** (ringan, ramah privasi) melalui konfigurasi, dimuat dengan `defer`/`afterInteractive`. Lacak event: klik WhatsApp, klik "Jadwalkan Demo", form terkirim, video diputar. Jika analitik menurunkan skor Lighthouse, muat setelah interaksi pertama.

---

## 12. Performa — target Lighthouse 100

Target **100/100/100/100** (Performance, Accessibility, Best Practices, SEO) di **mobile dan desktop**, diukur dengan Lighthouse CI pada build produksi.

Anggaran dan aturan:
- LCP < 1.8 detik (mobile, throttling default), CLS = 0, TBT < 100 ms.
- JavaScript first-load ≤ **90 KB gzip** untuk halaman utama. Utamakan Server Components; komponen client hanya untuk interaksi kecil (menu, form, video facade, carousel indicator, simulasi demo).
- Elemen LCP (judul hero) adalah teks, bukan gambar. Gambar di atas lipatan diberi `priority`; selebihnya lazy.
- Font: hanya bobot yang dipakai, preload font utama, `font-display: swap`, ukuran fallback disesuaikan agar tidak ada layout shift.
- Tidak ada pustaka UI berat, tidak ada jQuery, tidak ada carousel library, tidak ada animasi JS yang berjalan terus.
- Video & peta & widget pihak ketiga hanya dimuat saat diklik (facade).
- Semua gambar AVIF/WebP dengan `sizes` yang benar.
- CSS: Tailwind dengan purge bawaan; hindari CSS global besar.
- Header keamanan dasar (jika dideploy di platform yang mendukung): `Content-Security-Policy` yang wajar, `Referrer-Policy`, `X-Content-Type-Options`, `Permissions-Policy`.

Sertakan konfigurasi `lighthouserc.json` dan skrip `npm run lhci`. Jika ada skor di bawah 100, perbaiki sebelum milestone dinyatakan selesai, atau laporkan alasannya secara jujur jika memang di luar kendali (misalnya akibat lingkungan uji).

---

## 13. Aksesibilitas

- WCAG 2.2 AA. Navigasi keyboard penuh, fokus terlihat jelas (ring hijau 2px dengan offset), skip link "Langsung ke konten".
- Semua ikon dekoratif `aria-hidden`, tombol ikon punya `aria-label`.
- Animasi menghormati `prefers-reduced-motion`.
- Kontras warna lulus AA (bagian 5.1).
- Carousel dan segmented control dapat dioperasikan dengan keyboard dan pembaca layar.
- Form dengan `label` yang terhubung, pesan error dibacakan (`aria-live`).

---

## 14. Struktur proyek

```text
src/
├─ app/
│  ├─ layout.tsx            # font, metadata dasar, JSON-LD Organization
│  ├─ page.tsx              # landing page
│  ├─ terima-kasih/page.tsx
│  ├─ kebijakan-privasi/page.tsx
│  ├─ syarat-ketentuan/page.tsx
│  ├─ not-found.tsx
│  ├─ sitemap.ts
│  ├─ robots.ts
│  ├─ manifest.ts
│  └─ opengraph-image.(tsx|png)
├─ components/
│  ├─ brand/                # Logo, PulseLine, Knot, Wristband, EcgGrid
│  ├─ sections/             # Hero, Audience, Problems, Regulation, HowItWorks, Demo,
│  │                        # Benefits, BeforeAfter, Security, Process, Pioneer, About, Faq, FinalCta
│  ├─ ui/                   # CtaButton, Card, Chip, SegmentedControl, BottomSheet, VideoFacade
│  └─ layout/               # Header, Footer, MobileActionBar, WhatsAppFloat
├─ content/                 # copy semua section, faq.ts, regulation.ts
├─ config/site.ts
├─ lib/                     # seo.ts (helper JSON-LD), analytics.ts, form.ts
└─ styles/globals.css       # tokens, tekstur EKG, keyframes
public/
├─ images/ (+ CREDITS.md)
└─ icons/
```

Semua teks berasal dari `src/content/`, bukan ditulis langsung di komponen, agar mudah diedit tanpa menyentuh layout.

---

## 15. Aturan kerja untuk agent

1. Baca seluruh SPEC sebelum mulai. Sampaikan rencana singkat dan pertanyaan klarifikasi sebelum milestone M1.
2. Kerjakan per milestone. Setelah setiap milestone: jalankan `npm run build`, `npm run lint`, test Playwright, dan (mulai M3) Lighthouse CI; lalu **berhenti dan laporkan**: apa yang selesai, screenshot mobile (390px) dan desktop (1440px) setiap section yang dikerjakan, skor Lighthouse, aset yang dipakai, dan `TODO` yang tersisa.
3. Jangan mengarang fakta, angka, klien, testimoni, sertifikasi, atau nomor regulasi. Semua `TODO(verifikasi)` dan `TODO(isi)` dikumpulkan di `TODO.md`.
4. Jangan memakai nama, logo, atau aset resmi SATUSEHAT/Kemenkes.
5. Sebelum menyatakan selesai, lakukan **review "anti AI slop"**: periksa setiap section terhadap daftar larangan di bagian 4.2 dan laporkan hasilnya.
6. Commit kecil dan bermakna (Conventional Commits).

---

## 16. Milestone

### M1 — Fondasi & sistem desain
Setup Next.js + Tailwind + TypeScript, konfigurasi `site.ts`, design tokens, font, komponen brand (Logo SVG + varian + favicon/ikon, PulseLine, Knot, Wristband, tekstur EKG), komponen UI dasar, Header (termasuk bottom sheet mobile), Footer, MobileActionBar, halaman `/` kosong dengan layout.
**Selesai jika:** halaman contoh komponen (`/_dev/ui`, tidak di-build ke produksi atau di-`noindex`) menampilkan semua komponen brand di mobile dan desktop.

### M2 — Konten & section utama
Semua section 7.1–7.15 dengan copy final, aset foto (sudah diunduh, dioptimalkan, dicatat), ilustrasi SVG/CSS, animasi denyut, carousel, segmented control, FAQ, form (termasuk fallback WhatsApp), halaman pendukung.
**Selesai jika:** seluruh landing page tampil lengkap dan rapi di 375, 390, 768, 1024, 1440px.

### M3 — SEO, performa, aksesibilitas
Metadata, JSON-LD, sitemap, robots, manifest, OG image, analitik, optimasi gambar/font/JS, header keamanan, Lighthouse CI.
**Selesai jika:** Lighthouse 100 di empat kategori pada mobile dan desktop; JSON-LD valid; tidak ada error console.

### M4 — Peningkatan visual & finalisasi
Elemen 3D opsional (hanya jika tidak menurunkan skor), demo interaktif mini, polish micro-interaction, 404 custom, review anti AI slop, README (cara menjalankan, mengubah konfigurasi/copy, deploy ke Vercel atau server sendiri dengan `basePath`, submit sitemap ke Google & Bing), `TODO.md` final.
**Selesai jika:** semua kriteria di bagian 17 terpenuhi.

---

## 17. Kriteria penerimaan akhir

- [ ] Semua section bagian 7 ada, dengan copy sesuai bagian 6–7, tanpa placeholder tersisa (kecuali yang tercatat di `TODO.md`).
- [ ] Konsep "Denyut Data" terlihat konsisten: garis denyut, kertas EKG, label gelang pasien, kartu rekam medis, angka monospace, simpul berdenyut.
- [ ] Lolos review anti AI slop (bagian 4.2).
- [ ] Minimal 6 foto relevan + ilustrasi custom, semua tercatat di `CREDITS.md`, semua dioptimalkan.
- [ ] Logo custom SVG dengan semua turunannya (favicon, apple icon, manifest icons).
- [ ] Di mobile terasa seperti aplikasi: bottom sheet menu, bottom action bar, carousel snap, segmented control, safe-area.
- [ ] Lighthouse 100/100/100/100 mobile dan desktop.
- [ ] JSON-LD valid, sitemap & robots benar, OG image tampil saat tautan dibagikan di WhatsApp.
- [ ] WCAG AA, navigasi keyboard, reduced motion dihormati.
- [ ] Form berfungsi (endpoint atau fallback WhatsApp) dan mengarah ke `/terima-kasih`.
- [ ] Ganti nama produk, nomor WA, dan URL cukup dari `src/config/site.ts`.
- [ ] Disclaimer "bukan bagian dari Kementerian Kesehatan RI" ada di halaman Syarat & Ketentuan.
- [ ] Tidak ada klaim palsu: tidak ada testimoni, logo klien, angka, atau sertifikasi karangan.
