import { ArrowUpRight } from "lucide-react";
import { EcgGrid } from "@/components/brand/EcgGrid";
import { ecgPath } from "@/components/brand/ecg";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { regulation } from "@/content/regulation";

const BG_TRACE = ecgPath(1400, 60, [180, 620, 1060]);

/**
 * Pita regulasi berlatar --grad-deep: satu-satunya section gelap di tengah halaman,
 * menandai pergantian nada dari "masalah" ke "kewajiban". Nada informatif, bukan menakut-nakuti.
 * Panah ↗ hanya di tautan sumber karena tautan itu membuka dokumen di situs lain (R-08).
 */
export function Regulation() {
  return (
    <section
      id="regulasi"
      aria-labelledby="regulasi-title"
      className="on-dark relative overflow-hidden bg-grad-deep py-16 text-white md:py-28"
    >
      <Photo
        name="hospital-corridor"
        alt=""
        sizes="100vw"
        tint="none"
        className="absolute! inset-0 opacity-[0.12] mix-blend-luminosity"
      />
      <EcgGrid tone="dark" />
      <svg
        aria-hidden="true"
        viewBox="0 0 1400 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-40 w-full -translate-y-1/2 opacity-25 lg:block"
      >
        <path d={BG_TRACE} fill="none" stroke="#FFFFFF" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      </svg>

      <Container className="relative grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="flex flex-col justify-between gap-8">
          <SectionHeading
            id="regulasi-title"
            eyebrow={regulation.eyebrow}
            title={regulation.title}
            accent={regulation.titleAccent}
            tone="dark"
          />
          <p className="text-h3 max-w-[26ch] text-mint-300">{regulation.closing}</p>
        </div>

        <ol className="grid gap-3">
          {regulation.points.map((p, i) => (
            <li key={p.code} className="rounded-[20px] border border-white/12 bg-white/[0.06] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 font-mono text-[0.75rem] tracking-[0.06em] text-mint-300">
                <span>
                  {String(i + 1).padStart(2, "0")} · {p.code}
                </span>
              </div>
              <p className="mt-2.5 text-[1.0625rem] leading-relaxed font-medium text-white">{p.text}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-3">
                <a
                  href={p.source.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center gap-1.5 text-[0.875rem] font-semibold text-mint-100 underline decoration-mint-300/40 underline-offset-4 transition hover:text-white hover:decoration-white"
                >
                  {regulation.sourceLabel}
                  <span className="sr-only">: {p.source.label} (membuka situs Kemenkes di tab baru)</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="font-mono text-[0.75rem] text-mint-100/80">
                  {p.source.label}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
