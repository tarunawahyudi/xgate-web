import { LockKeyhole, ShieldCheck } from "lucide-react";
import { Knot } from "@/components/brand/Knot";
import { CheckKnot } from "@/components/ui/CheckKnot";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { security as s } from "@/content/landing";

/**
 * Ilustrasi "brankas data" isometrik dari lapisan kartu bertumpuk (CSS 3D, tanpa gambar):
 * lapisan bawah = server RS (foto rak), tengah = data tersamar, atas = gembok baca-saja.
 */
function Vault() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[440px] [perspective:1400px]">
      <div className="vault absolute inset-[6%] [transform-style:preserve-3d]">
        {/* Lapisan 1: server */}
        <div className="absolute inset-0 overflow-hidden rounded-[28px] border border-green-900 shadow-lift [transform:translateZ(0px)]">
          <Photo name={s.photo.name} alt="" sizes="440px" tint="deep" className="size-full" />
          <span className="absolute bottom-4 left-4 font-mono text-[0.6875rem] tracking-[0.08em] text-mint-100">
            {s.vault.header}
          </span>
        </div>
        {/* Lapisan 2: data tersamar */}
        <div className="absolute inset-x-[10%] top-[16%] rounded-[20px] border border-line bg-white/95 p-4 shadow-soft [transform:translateZ(60px)]">
          <div className="flex items-center justify-between border-b border-dashed border-line pb-2 font-mono text-[0.625rem] text-ink-muted">
            <span>REKAM MEDIS</span>
            <span className="flex items-center gap-1 text-green-700">
              <Knot size="sm" /> TERSAMAR
            </span>
          </div>
          <ul className="mt-2 space-y-1.5 font-mono text-[0.75rem] text-green-900">
            {s.vault.rows.map((r) => (
              <li key={r} className="whitespace-pre">
                {r}
              </li>
            ))}
          </ul>
        </div>
        {/* Lapisan 3: gembok */}
        <div className="absolute right-[8%] bottom-[12%] flex items-center gap-3 rounded-[18px] bg-green-700 py-3 pr-4 pl-3 text-white shadow-lift [transform:translateZ(120px)]">
          <span className="grid size-10 place-items-center rounded-[12px] bg-white/15">
            <LockKeyhole className="size-5" strokeWidth={2} />
          </span>
          <span className="leading-tight">
            <span className="block font-mono text-[0.6875rem] tracking-[0.06em]">{s.vault.mode}</span>
            <span className="mt-0.5 flex items-center gap-1 font-mono text-[0.625rem] text-mint-100">
              <ShieldCheck className="size-3" /> {s.vault.log}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function Security() {
  return (
    <section id="keamanan" aria-labelledby="keamanan-title" className="bg-white py-16 md:py-28">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Vault />
        <div>
          <SectionHeading id="keamanan-title" eyebrow={s.eyebrow} title={s.title} accent={s.titleAccent} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-6">
            {s.points.map((p) => (
              <li key={p.title} className="flex gap-3">
                <CheckKnot className="mt-0.5 size-7" />
                <div>
                  <h3 className="text-[1.0625rem] leading-snug font-bold text-green-900">{p.title}</h3>
                  <p className="mt-1 text-[0.9375rem] text-ink-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
