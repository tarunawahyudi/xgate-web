import { History, X, Check } from "lucide-react";
import { Wristband } from "@/components/brand/Wristband";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { benefits as b } from "@/content/landing";

const card = "relative overflow-hidden rounded-[20px] border border-line bg-white";

/** Grafik garis naik di dokumen laporan (ilustrasi, tanpa angka). */
function ReportDoc() {
  return (
    <div className="relative rounded-[14px] border border-line bg-white p-4 shadow-soft">
      <div className="flex items-center justify-between font-mono text-[0.6875rem] tracking-[0.04em] text-ink-muted">
        <span>{b.accreditation.report.header}</span>
        <span>{b.accreditation.report.label}</span>
      </div>
      <svg viewBox="0 0 300 110" className="mt-3 h-28 w-full" aria-hidden="true">
        {[20, 50, 80].map((y) => (
          <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#DCEFE6" strokeDasharray="3 4" />
        ))}
        <path d="M0 92 L50 84 L100 70 L150 60 L200 38 L250 30 L300 14 L300 110 L0 110 Z" fill="rgb(16 185 129 / .12)" />
        <path
          d="M0 92 L50 84 L100 70 L150 60 L200 38 L250 30 L300 14"
          fill="none"
          stroke="#059669"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="300" cy="14" r="4" fill="#059669" />
      </svg>
      <div className="mt-2 flex justify-between font-mono text-[0.625rem] text-ink-muted">
        {["JAN", "FEB", "MAR", "APR", "MEI", "JUN", "JUL"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}

/**
 * Bento grid: ukuran kartu mengikuti bobot isi (akreditasi = kekhawatiran terbesar pimpinan,
 * jadi kartu terbesar; pendampingan = penutup, jadi kartu lebar). Tiap kartu punya visual berbeda.
 */
export function Benefits() {
  return (
    <section id="manfaat" aria-labelledby="manfaat-title" className="bg-paper py-16 md:py-28">
      <Container>
        <SectionHeading id="manfaat-title" eyebrow={b.eyebrow} title={b.title} />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {/* 1. Akreditasi (besar) */}
          <article className={`${card} grid md:col-span-2 lg:col-span-4 lg:grid-cols-[1fr_1.05fr]`}>
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
              <div>
                <h3 className="text-h2 max-w-[16ch] text-[clamp(1.5rem,1.2rem+1.2vw,2.125rem)]!">
                  {b.accreditation.title}
                </h3>
                <p className="mt-3 max-w-[38ch] text-ink-muted">{b.accreditation.text}</p>
              </div>
              <ReportDoc />
            </div>
            <Photo
              name={b.accreditation.photo.name}
              alt={b.accreditation.photo.alt}
              sizes="(min-width: 1024px) 380px, 100vw"
              className="hidden min-h-full lg:block"
            />
          </article>

          {/* 2. Staf */}
          <article className={`${card} flex flex-col lg:col-span-2`}>
            <Photo
              name={b.staff.photo.name}
              alt={b.staff.photo.alt}
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
              className="aspect-[16/10]"
            />
            <div className="flex flex-1 flex-col justify-between gap-5 p-6">
              <div>
                <h3 className="text-h3">{b.staff.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-muted">{b.staff.text}</p>
              </div>
              <p className="flex items-center gap-2.5 font-mono text-[0.9375rem] font-medium text-green-800">
                <span className="grid size-9 place-items-center rounded-full bg-mint-100">
                  <History className="size-[18px]" aria-hidden="true" strokeWidth={2} />
                </span>
                {b.staff.counter}
              </p>
            </div>
          </article>

          {/* 3. Semua layanan */}
          <article className={`${card} p-6 lg:col-span-2`}>
            <h3 className="text-h3">{b.services.title}</h3>
            <p className="mt-2 text-[0.9375rem] text-ink-muted">{b.services.text}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {b.services.modules.map((mod, i) => (
                <li key={mod} className={i % 2 ? "translate-x-3" : ""}>
                  <Wristband as="span">{mod}</Wristband>
                </li>
              ))}
            </ul>
          </article>

          {/* 4. Data tertahan */}
          <article className={`${card} p-6 lg:col-span-2`}>
            <h3 className="text-h3">{b.fixes.title}</h3>
            <p className="mt-2 text-[0.9375rem] text-ink-muted">{b.fixes.text}</p>
            <ul className="mt-5 divide-y divide-dashed divide-line rounded-[14px] border border-line bg-paper">
              {b.fixes.rows.map((r) => (
                <li key={r.reg} className="flex items-center justify-between gap-3 px-3 py-2.5">
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.6875rem] text-ink-muted">{r.reg}</span>
                    <span className="block truncate text-[0.875rem] font-semibold text-green-900">{r.reason}</span>
                  </span>
                  <Chip status="held">{b.fixes.chip}</Chip>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-right font-mono text-[0.6875rem] text-ink-muted">{b.accreditation.report.label}</p>
          </article>

          {/* 5. Biaya */}
          <article className={`${card} p-6 lg:col-span-2`}>
            <h3 className="text-h3">{b.cost.title}</h3>
            <p className="mt-2 text-[0.9375rem] text-ink-muted">{b.cost.text}</p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {b.cost.compare.map((col, ci) => (
                <div
                  key={col.label}
                  className={`rounded-[14px] p-3 ${ci ? "bg-mint-100 text-green-900" : "border border-dashed border-line bg-paper text-ink-muted"}`}
                >
                  <p className={`font-mono text-[0.6875rem] tracking-[0.04em] ${ci ? "text-green-800" : ""}`}>
                    {col.label.toUpperCase()}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {col.points.map((pt) => (
                      <li key={pt} className="flex gap-1.5 text-[0.8125rem] leading-snug">
                        {ci ? (
                          <Check
                            className="mt-0.5 size-3.5 shrink-0 text-green-700"
                            aria-hidden="true"
                            strokeWidth={2.5}
                          />
                        ) : (
                          <X className="mt-0.5 size-3.5 shrink-0 text-ink-muted" aria-hidden="true" strokeWidth={2.5} />
                        )}
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>

          {/* 6. Pendampingan (lebar) */}
          <article className={`${card} on-dark min-h-[18rem] border-green-900 md:col-span-2 lg:col-span-6`}>
            <Photo
              name={b.support.photo.name}
              alt={b.support.photo.alt}
              sizes="(min-width: 1200px) 1152px, 100vw"
              tint="deep"
              className="absolute! inset-0"
            />
            <div className="relative flex h-full flex-col justify-end gap-3 p-6 sm:p-10 md:max-w-[60%]">
              <Wristband tone="dark" as="span" className="self-start">
                {b.support.tag}
              </Wristband>
              <h3 className="text-h2 text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)]! text-white">{b.support.title}</h3>
              <p className="max-w-[44ch] text-mint-100">{b.support.text}</p>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
