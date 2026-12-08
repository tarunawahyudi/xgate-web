import type { Metadata } from "next";
import { EcgGrid, Glow } from "@/components/brand/EcgGrid";
import { Knot } from "@/components/brand/Knot";
import { Logo } from "@/components/brand/Logo";
import { LogoMark } from "@/components/brand/LogoMark";
import { PulseLine } from "@/components/brand/PulseLine";
import { Wristband } from "@/components/brand/Wristband";
import { ChartCard } from "@/components/ui/ChartCard";
import { Chip } from "@/components/ui/Chip";
import { CtaButton } from "@/components/ui/CtaButton";
import { SegmentDemo } from "./SegmentDemo";

// Halaman katalog komponen. Hanya ada saat `next dev` (pageExtensions "dev.tsx").
export const metadata: Metadata = {
  title: "Katalog komponen (dev)",
  robots: { index: false, follow: false },
};

const swatches = [
  ["--green-950", "#022C22"],
  ["--green-900", "#052E25"],
  ["--green-800", "#064E3B"],
  ["--green-700", "#047857"],
  ["--green-600", "#059669"],
  ["--green-500", "#10B981"],
  ["--green-400", "#34D399"],
  ["--mint-300", "#6EE7B7"],
  ["--mint-100", "#D1FAE5"],
  ["--mint-50", "#ECFDF5"],
  ["--teal-500", "#14B8A6"],
  ["--paper", "#F7FBF9"],
  ["--ink", "#0B2A22"],
  ["--ink-muted", "#46655C"],
  ["--line", "#DCEFE6"],
  ["--status-ok", "#16A34A"],
  ["--status-held", "#D97706"],
  ["--status-fail", "#DC2626"],
] as const;

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-dashed border-line py-10">
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default function DevUi() {
  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-28 pb-20 sm:px-6">
      <Wristband>DEV · KATALOG KOMPONEN</Wristband>
      <h1 className="text-h1 mt-5">
        Sistem desain <span className="font-serif font-normal italic tracking-normal">Denyut Data</span>
      </h1>

      <Block title="Logo">
        <div className="flex flex-wrap items-center gap-8">
          <Logo />
          <Logo variant="symbol" />
          <LogoMark className="size-16" />
          <div className="rounded-[20px] bg-grad-deep p-5">
            <Logo tone="white" />
          </div>
          <div className="rounded-[20px] bg-green-950 p-5">
            <LogoMark tone="white" className="size-12" />
          </div>
        </div>
      </Block>

      <Block title="Tipografi">
        <p className="text-h1">
          Terkirim lengkap. <span className="font-serif font-normal italic tracking-normal">Tanpa ganti SIMRS.</span>
        </p>
        <p className="text-h2 mt-4 font-display text-green-900">
          Tiga langkah. <span className="grad-text">Tanpa mengganggu pelayanan.</span>
        </p>
        <p className="text-h3 mt-4 font-display text-green-900">Staf kembali ke pekerjaan utamanya.</p>
        <p className="measure mt-3 text-ink-muted">
          Teks isi Plus Jakarta Sans 16px di mobile, 17px di desktop, line-height 1.65, lebar maksimum ±65 karakter.
        </p>
        <p className="mt-3 font-mono text-sm text-green-800">ICD-10 J06.9 · KFA 93000123 · 97% · NO. REG: 26-00123</p>
      </Block>

      <Block title="Warna">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map(([name, hex]) => (
            <li key={name} className="overflow-hidden rounded-[12px] border border-line bg-white">
              <span className="block h-14" style={{ background: hex }} />
              <span className="block px-3 py-2 font-mono text-[0.6875rem] leading-snug text-ink">
                {name}
                <br />
                <span className="text-ink-muted">{hex}</span>
              </span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Garis denyut (PulseLine)">
        <PulseLine />
        <PulseLine className="mt-6" knots={false} align="start" />
        <div className="relative mt-6 overflow-hidden rounded-[20px] bg-grad-deep px-6 py-8">
          <PulseLine tone="dark" />
        </div>
      </Block>

      <Block title="Simpul (Knot)">
        <div className="flex flex-wrap items-center gap-6">
          <Knot size="sm" />
          <Knot size="md" />
          <Knot size="lg" pulse />
          <Knot size="md" tone="amber" pulse />
          <span className="rounded-full bg-green-900 p-3">
            <Knot size="md" tone="mint" pulse />
          </span>
        </div>
      </Block>

      <Block title="Gelang pasien (Wristband)">
        <div className="flex flex-wrap gap-3">
          <Wristband>MODUL 01 · PENDAFTARAN</Wristband>
          <Wristband>DIAGNOSIS AWAL</Wristband>
          <span className="rounded-full bg-green-900 p-2">
            <Wristband tone="dark" as="span">
              KUOTA TERBATAS · 3 FASKES
            </Wristband>
          </span>
        </div>
      </Block>

      <Block title="Kertas EKG + glow">
        <div className="relative h-56 overflow-hidden rounded-[28px] border border-line bg-paper">
          <EcgGrid />
          <Glow className="-top-40 -right-32" />
          <p className="relative p-6 font-mono text-xs text-ink-muted">ecg-paper · ecg-fade · --glow</p>
        </div>
        <div className="relative mt-4 h-40 overflow-hidden rounded-[28px] bg-grad-deep">
          <EcgGrid tone="dark" />
          <p className="relative p-6 font-mono text-xs text-mint-100">ecg-paper-dark di atas --grad-deep</p>
        </div>
      </Block>

      <Block title="Tombol CTA">
        <div className="flex flex-wrap gap-3">
          <CtaButton href="/#kontak" cta="dev-primary">
            Jadwalkan Demo
          </CtaButton>
          <CtaButton href="/#kontak" cta="dev-primary-lg" size="lg">
            Jadwalkan Demo Gratis
          </CtaButton>
          <CtaButton href="https://wa.me/" cta="dev-wa" variant="secondary" whatsapp>
            Tanya via WhatsApp
          </CtaButton>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 rounded-[20px] bg-grad-deep p-5">
          <CtaButton href="/#kontak" cta="dev-light" variant="light" size="lg">
            Daftar Jadi Mitra Perintis
          </CtaButton>
          <CtaButton href="https://wa.me/" cta="dev-ghost" variant="ghost-dark" size="lg" whatsapp>
            Chat via WhatsApp
          </CtaButton>
        </div>
      </Block>

      <Block title="Chip status">
        <div className="flex flex-wrap gap-2">
          <Chip status="ok">Terkirim</Chip>
          <Chip status="held">Tertahan</Chip>
          <Chip status="fail">Gagal</Chip>
          <Chip>IGD</Chip>
        </div>
      </Block>

      <Block title="Kartu rekam medis (ChartCard)">
        <div className="grid gap-4 md:grid-cols-3">
          <ChartCard code="NO. REG: 26-00123" aside={<Chip status="ok">Terkirim</Chip>}>
            <h3 className="text-h3">Kunjungan rawat jalan</h3>
            <p className="mt-1 text-ink-muted">Diagnosis dan resep sudah tercatat.</p>
          </ChartCard>
          <ChartCard tone="paper" code="GEJALA 02" aside={<Chip status="held">Tertahan</Chip>}>
            <h3 className="text-h3">IGD tertinggal</h3>
            <p className="mt-1 text-ink-muted">NIK pasien belum diisi.</p>
          </ChartCard>
          <div className="rounded-[24px] bg-grad-deep p-3">
            <ChartCard tone="dark" code="MONITOR · HARI INI" aside={<Chip status="fail">Gagal</Chip>}>
              <h3 className="text-h3 text-white">Kartu gelap</h3>
              <p className="mt-1 text-mint-100">Untuk section regulasi dan CTA.</p>
            </ChartCard>
          </div>
        </div>
      </Block>

      <Block title="Segmented control">
        <SegmentDemo />
      </Block>

      <Block title="Bottom sheet">
        <p className="text-ink-muted">
          Buka di lebar &lt; 768px, lalu ketuk tombol menu di header. Tutup dengan tombol X, tap latar, Escape, atau
          geser handle ke bawah.
        </p>
      </Block>
    </div>
  );
}
