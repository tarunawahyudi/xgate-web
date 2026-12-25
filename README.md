# XGATE: landing page

Landing page integrasi SIMRS ke SATUSEHAT. Next.js 16 (App Router), TypeScript strict, Tailwind v4. Semua halaman statis, ditambah satu route server untuk form (`/api/kontak`). Siap dideploy ke Vercel.

## Menjalankan

Butuh Node.js 22 atau lebih baru.

```bash
npm install
cp .env.example .env  # lalu isi nilainya
npm run dev          # http://localhost:3000/
```

| Skrip | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan. |
| `npm run build` | Build produksi ke `.next/`. |
| `npm run serve` | Menyajikan hasil build di http://localhost:4173/. |
| `npm run lint` / `typecheck` / `format` | ESLint, `tsc --noEmit`, Prettier. |
| `npm test` | Playwright (desktop + mobile) terhadap hasil build. Jalankan `npm run build` dulu, dengan `.env` yang memuat site key Turnstile. Resend dan Turnstile memakai tiruan, jadi tidak ada email terkirim. Sekali saja: `npm run test:install`. |
| `npm run lhci` / `lhci:desktop` | Lighthouse CI mobile / desktop terhadap hasil build. Laporan di `.lighthouseci/`. |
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

## Form konsultasi

Browser mengirim isian ke `/api/kontak`. Route itu memvalidasi isian, memeriksa token Cloudflare Turnstile, lalu mengirim email lewat Resend. Semua konfigurasinya di `.env` (salin dari `.env.example`):

| Variabel | Kegunaan |
| --- | --- |
| `RESEND_API_KEY` | API key Resend. |
| `CONTACT_FROM_EMAIL` | Alamat pengirim. Domainnya harus terverifikasi di Resend. |
| `CONTACT_TO_EMAIL` | Penerima isian form, pisahkan dengan koma bila lebih dari satu. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Site key Turnstile. Dibaca saat build. |
| `TURNSTILE_SECRET_KEY` | Secret key Turnstile. |

Key Turnstile di `.env.example` adalah key uji Cloudflare yang selalu lolos. **Wajib diganti di produksi**, karena dengan key itu captcha tidak melindungi apa pun.

Bila email tidak sampai, lihat log server dengan awalan `[kontak]`. Lapisan anti-spam lain: honeypot dan batas waktu pengisian minimal 2,5 detik.

## Analitik

Opsional dan ramah privasi, dimuat setelah interaksi pertama sehingga tidak memengaruhi skor Lighthouse. Isi `site.analytics`:

- Plausible: `provider: "plausible"`, `domain: "xgate.id"`.
- Umami: `provider: "umami"`, `scriptSrc`, `websiteId`.

CSP di `vercel.ts` otomatis mengizinkan origin skrip yang dipilih. Setiap elemen `data-cta` mengirim event klik.

## Deploy ke Vercel

1. Import repo di Vercel (atau `vercel` dari CLI; perbarui dulu dengan `npm i -g vercel@latest`). Framework terdeteksi sebagai Next.js; build `npm run build`. Konfigurasi ada di `vercel.ts`: header keamanan, CSP, cache gambar, dan region fungsi (`sin1`, Singapura).
2. Environment variable: isi semua variabel form di atas (dengan key Turnstile produksi). Yang berikut opsional:

   | Variabel | Default | Kegunaan |
   | --- | --- | --- |
   | `NEXT_PUBLIC_BASE_PATH` | kosong | Subpath situs. Isi hanya bila tidak dideploy di root domain. |
   | `NEXT_PUBLIC_SITE_URL` | `https://xgate.id` | URL kanonik (canonical, OG, sitemap, JSON-LD). Tanpa garis miring di akhir. |

Pasang domain `xgate.id` di proyek Vercel ini. Situs disajikan di root domain.

Untuk deploy di subpath, isi `NEXT_PUBLIC_BASE_PATH` (mis. `/xgate`) dan sertakan subpath itu di `NEXT_PUBLIC_SITE_URL`.

Deploy preview: set `NEXT_PUBLIC_SITE_URL` ke URL preview agar URL OG tidak menunjuk ke produksi.

**Hosting sendiri:** butuh server Node.js, bukan hosting statis. Jalankan `npm run build` lalu `npx next start`, dan tambahkan header keamanan dari `vercel.ts` ke konfigurasi server.

## Setelah live

1. Google Search Console: tambahkan properti, isi `site.googleSiteVerification`, deploy ulang, lalu kirim `https://xgate.id/sitemap.xml`.
2. Bing Webmaster Tools: isi `site.bingSiteVerification` (atau impor dari Search Console), lalu kirim sitemap yang sama.
3. Uji pratinjau tautan di WhatsApp dan LinkedIn (gambar OG ada di `/opengraph-image`).

## Struktur

```
src/
  app/            rute: api/kontak (form), beranda, kebijakan-privasi, syarat-ketentuan, terima-kasih, 404,
                  sitemap, robots, manifest, OG image, ikon
  components/
    brand/        logo XGATE, ikon 3D, ikon WhatsApp
    layout/       header, footer, bar aksi mobile, tombol WA, analitik
    sections/     satu file per section landing
    ui/           tombol, kartu, segmented control, bottom sheet, foto
  config/site.ts  konfigurasi tunggal
  content/        semua copy
  lib/            SEO (JSON-LD), form, analitik, tautan
  styles/         token desain XGATE (warna dari logo, motif bilah miring)
scripts/          optimasi gambar, ikon
tests/            Playwright
```

### Rencana: artikel

Untuk blog nanti, tambahkan `src/app/artikel/[slug]/page.tsx` dengan `generateStaticParams` yang membaca `content/artikel/*.mdx` (via `@next/mdx`), plus `src/app/artikel/page.tsx` untuk indeks. Tambahkan rutenya ke `src/app/sitemap.ts` dan JSON-LD `Article` di `src/lib/seo.tsx`.
