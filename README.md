# Simpul oleh Naluris: landing page

Landing page integrasi SIMRS ke SATUSEHAT. Next.js 16 (App Router), TypeScript strict, Tailwind v4, diekspor statis (`out/`) dan siap dideploy ke Vercel.

## Menjalankan

Butuh Node.js 22 atau lebih baru.

```bash
npm install
npm run dev          # http://localhost:3000/simpul/
```

| Skrip | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan. Halaman katalog komponen ada di `/simpul/_dev/ui/` (hanya saat dev). |
| `npm run build` | Static export ke `out/`. |
| `npm run serve` | Menyajikan `out/` di http://localhost:4173/simpul/ (meniru basePath, dengan gzip). |
| `npm run lint` / `typecheck` / `format` | ESLint, `tsc --noEmit`, Prettier. |
| `npm test` | Playwright (desktop + mobile) terhadap hasil build. Jalankan `npm run build` dulu. Sekali saja: `npm run test:install`. |
| `npm run lhci` / `lhci:desktop` | Lighthouse CI mobile / desktop terhadap `out/`. Laporan di `.lighthouseci/`. |
| `npm run images` | Mengoptimalkan foto `assets/photos/*.jpg` jadi AVIF + WebP. |
| `npm run icons` | Membuat ulang favicon dan ikon PWA dari `brand/logo-mark*.svg`. |

## Mengubah isi

- **Nama produk, nomor WhatsApp, email, tautan, form, analitik:** hanya di `src/config/site.ts`.
- **Copy halaman:** `src/content/landing.ts` (semua section), `faq.ts`, `regulation.ts` (poin regulasi beserta sumbernya), `legal.ts` (privasi, syarat, terima kasih, 404), `nav.ts`, `common.ts`. Komponen tidak menyimpan teks.
- **FAQ:** cukup ubah `src/content/faq.ts`. JSON-LD FAQPage dibuat dari data yang sama, jadi selalu sama dengan yang tampil.
- **Slot Program Mitra Perintis:** `site.pioneerSlotsFilled` (0 sampai 3).
- **Foto founder:** taruh file di `public/images/`, lalu isi `site.founder.photo` dengan path-nya (mis. `/images/founder.jpg`). Kosong berarti siluet placeholder.

Semua nilai yang belum ada tercatat di `TODO.md`.

## Gambar

1. Simpan JPG asli di `assets/photos/<nama>.jpg`.
2. `npm run images` membuat `public/images/<nama>-{480,800,1200}.{avif,webp}` dan memperbarui `src/content/images.generated.ts` (ukuran asli untuk mencegah layout shift).
3. Pakai lewat komponen `<Photo name="<nama>" alt="..." />`.
4. Catat sumber dan lisensinya di `public/images/CREDITS.md`.

Jangan memakai logo atau aset resmi SATUSEHAT maupun Kemenkes.

## Form "Cek Kepatuhan Gratis"

Tanpa konfigurasi, form membuka WhatsApp berisi isian lalu pindah ke `/terima-kasih/`. Untuk mengirim ke email:

- **Web3Forms (disarankan, gratis):** daftar di web3forms.com, lalu isi `formEndpoint: "https://api.web3forms.com/submit"` dan `formAccessKey: "<access key>"`. Access key ini memang publik.
- **Formspree:** isi `formEndpoint: "https://formspree.io/f/<id>"`.
- **Endpoint lain:** isi `formEndpoint`, lalu tambahkan domainnya ke `connect-src` di `vercel.ts` (CSP).

Proteksi spam: honeypot dan batas waktu pengisian minimal 2,5 detik, tanpa reCAPTCHA.

## Analitik

Opsional dan ramah privasi, dimuat setelah interaksi pertama sehingga tidak memengaruhi skor Lighthouse. Isi `site.analytics`:

- Plausible: `provider: "plausible"`, `domain: "naluris.com"`.
- Umami: `provider: "umami"`, `scriptSrc`, `websiteId`.

CSP di `vercel.ts` otomatis mengizinkan origin skrip yang dipilih. Setiap elemen `data-cta` mengirim event klik.

## Deploy ke Vercel

1. Import repo di Vercel (atau `vercel` dari CLI; perbarui dulu dengan `npm i -g vercel@latest`). Framework terdeteksi sebagai Next.js; build `npm run build`. Konfigurasi ada di `vercel.ts`: header keamanan, CSP, cache gambar, redirect `/` ke basePath, dan rewrite `/robots.txt`.
2. Environment variable (opsional):

   | Variabel | Default | Kegunaan |
   | --- | --- | --- |
   | `NEXT_PUBLIC_BASE_PATH` | `/simpul` | Subpath situs. Isi string kosong untuk deploy di root domain/subdomain. |
   | `NEXT_PUBLIC_SITE_URL` | `https://naluris.com/simpul` | URL kanonik (canonical, OG, sitemap, JSON-LD). Tanpa garis miring di akhir. |

Pilihan alamat:

- **`naluris.com/simpul` dengan naluris.com milik situs lain:** deploy proyek ini (default basePath `/simpul`), lalu di proyek naluris.com tambahkan rewrite `"/simpul/:path*"` ke `https://<proyek-ini>.vercel.app/simpul/:path*`. Salin baris `Disallow` dan `Sitemap` dari `out/robots.txt` ke robots.txt naluris.com, karena crawler hanya membaca robots.txt di root domain.
- **Proyek ini memegang naluris.com:** pasang domain di proyek ini. Root dialihkan ke `/simpul/` dan `/robots.txt` disajikan otomatis.
- **Subdomain (mis. simpul.naluris.com):** set `NEXT_PUBLIC_BASE_PATH=""` dan `NEXT_PUBLIC_SITE_URL=https://simpul.naluris.com`.

Deploy preview: set `NEXT_PUBLIC_SITE_URL` ke URL preview agar URL OG tidak menunjuk ke produksi.

**Hosting sendiri:** `npm run build`, lalu unggah isi `out/` ke folder `simpul/` di server statis mana pun. Tambahkan header keamanan dari `vercel.ts` ke konfigurasi server.

## Setelah live

1. Google Search Console: tambahkan properti, isi `site.googleSiteVerification`, deploy ulang, lalu kirim `https://naluris.com/simpul/sitemap.xml`.
2. Bing Webmaster Tools: isi `site.bingSiteVerification` (atau impor dari Search Console), lalu kirim sitemap yang sama.
3. Uji pratinjau tautan di WhatsApp dan LinkedIn (gambar OG ada di `/simpul/opengraph-image`).

## Struktur

```
src/
  app/            rute: beranda, kebijakan-privasi, syarat-ketentuan, terima-kasih, 404,
                  sitemap, robots, manifest, OG image, ikon
  components/
    brand/        logo, simpul (knot), garis denyut EKG, ikon
    layout/       header, footer, bar aksi mobile, tombol WA, analitik
    sections/     satu file per section landing
    ui/           tombol, kartu, segmented control, bottom sheet, foto
  config/site.ts  konfigurasi tunggal
  content/        semua copy
  lib/            SEO (JSON-LD), form, analitik, tautan
  styles/         token desain "Denyut Data" dan animasi
scripts/          optimasi gambar, ikon, server statis
tests/            Playwright
```

### Rencana: artikel

Untuk blog nanti, tambahkan `src/app/artikel/[slug]/page.tsx` dengan `generateStaticParams` yang membaca `content/artikel/*.mdx` (via `@next/mdx`), plus `src/app/artikel/page.tsx` untuk indeks. Tambahkan rutenya ke `src/app/sitemap.ts` dan JSON-LD `Article` di `src/lib/seo.tsx`. Static export tetap berlaku.
