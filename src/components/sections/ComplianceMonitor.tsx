import Link from "next/link";
import { Check } from "lucide-react";
import { Knot } from "@/components/brand/Knot";
import { ecgPath } from "@/components/brand/ecg";
import { hero } from "@/content/landing";

const m = hero.monitor;
const R = 34;
const C = 2 * Math.PI * R;
const TRACE = ecgPath(520, 34, [70, 250, 400]);

/**
 * Kartu "Monitor Kepatuhan" bergaya monitor pasien (HTML/CSS, bukan gambar).
 * Latar gelap dipilih karena meniru layar monitor pasien dan menjadi satu-satunya
 * titik fokus gelap di hero yang terang. Semua angka berlabel "Ilustrasi".
 */
export function ComplianceMonitor() {
  return (
    <figure aria-label={m.label} className="relative mx-auto w-full max-w-[540px]">
      <div className="relative overflow-hidden rounded-[28px] border border-green-900 bg-green-950 p-1.5 shadow-lift">
        <div className="relative overflow-hidden rounded-[22px] bg-[radial-gradient(120%_80%_at_80%_0%,#064E3B_0%,#022C22_60%)]">
          <div aria-hidden="true" className="ecg-paper-dark pointer-events-none absolute inset-0 opacity-70" />

          {/* Header monitor */}
          <div className="relative flex items-center justify-between gap-3 border-b border-dashed border-white/12 px-4 py-3 font-mono text-[0.6875rem] tracking-[0.06em] text-mint-100 sm:px-5">
            <span className="truncate">{m.header}</span>
            <span className="flex shrink-0 items-center gap-2">
              <span className="flex items-center gap-1.5 text-mint-300">
                <Knot size="sm" tone="mint" pulse />
                {m.live}
              </span>
              <span className="rounded-full border border-white/20 px-2 py-0.5 text-[0.625rem] text-mint-100">
                {m.illustration}
              </span>
            </span>
          </div>

          {/* Skor + jejak denyut */}
          <div className="relative grid grid-cols-[auto_1fr] items-center gap-4 px-4 pt-5 sm:gap-5 sm:px-5">
            <div className="relative size-[88px] sm:size-24">
              <svg viewBox="0 0 80 80" className="size-full -rotate-90" aria-hidden="true">
                <circle cx="40" cy="40" r={R} fill="none" stroke="rgb(110 231 183 / .14)" strokeWidth="6" />
                <circle
                  cx="40"
                  cy="40"
                  r={R}
                  fill="none"
                  stroke="var(--green-400)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - m.score / 100)}
                  className="monitor-ring"
                  style={{ "--ring-from": C } as React.CSSProperties}
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center font-mono text-[1.375rem] font-medium text-white sm:text-2xl">
                {m.score}%
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-[0.9375rem] leading-snug font-semibold text-white">{m.scoreText}</p>
              <div className="mt-2 flex items-center justify-between font-mono text-[0.625rem] tracking-[0.08em] text-mint-300">
                <span>{m.trace.from}</span>
                <span>{m.trace.to}</span>
              </div>
              <svg viewBox="0 0 520 60" className="mt-1 h-11 w-full overflow-visible" fill="none" aria-hidden="true">
                <path
                  d={TRACE}
                  pathLength={1}
                  className="monitor-trace"
                  stroke="var(--green-400)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
                <g className="monitor-dots">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <circle
                      key={i}
                      cx={-20 - i * 26}
                      cy="34"
                      r="3"
                      fill="var(--mint-300)"
                      style={{ animationDelay: `${2.2 + i * 0.22}s` }}
                    />
                  ))}
                </g>
              </svg>
            </div>
          </div>

          {/* Modul */}
          <ul className="relative mt-4 grid gap-2.5 px-4 sm:px-5">
            {m.modules.map((mod, i) => (
              <li key={mod.name} className="grid grid-cols-[6.5rem_1fr_2.75rem] items-center gap-3">
                <span className="text-[0.8125rem] font-medium text-mint-100">{mod.name}</span>
                <span className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <span
                    className="monitor-bar block h-full origin-left rounded-full bg-green-400"
                    style={{ width: `${mod.value}%`, animationDelay: `${0.5 + i * 0.12}s` }}
                  />
                </span>
                <span className="text-right font-mono text-[0.8125rem] text-white">{mod.value}%</span>
              </li>
            ))}
          </ul>

          {/* Peringatan */}
          <div className="relative m-4 mt-4 flex items-center gap-3 rounded-[14px] border border-status-held/40 bg-[#78350F]/35 px-3.5 py-2.5 sm:m-5 sm:mt-4">
            <Knot size="sm" tone="amber" />
            <p className="min-w-0 flex-1 text-[0.8125rem] leading-snug text-[#FDE68A]">
              <span className="font-mono font-medium text-white">{m.alert.count}</span> {m.alert.text}
            </p>
            <Link
              href="/#manfaat"
              data-cta="hero-monitor-fix"
              className="inline-flex min-h-11 shrink-0 items-center rounded-[10px] bg-[#FDE68A] px-3 text-[0.8125rem] font-bold text-[#78350F] transition hover:bg-white active:scale-95"
            >
              {m.alert.action}
            </Link>
          </div>
        </div>
      </div>

      {/* Toast melayang */}
      <div
        aria-hidden="true"
        className="monitor-toast absolute -bottom-5 left-3 flex max-w-[86%] items-center gap-2.5 rounded-[16px] border border-line bg-white py-2.5 pr-4 pl-2.5 shadow-soft sm:-left-8"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mint-100 text-green-700">
          <Check className="size-4" strokeWidth={2.5} />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block text-[0.8125rem] font-bold text-green-900">{m.toast.title}</span>
          <span className="block truncate font-mono text-[0.6875rem] text-ink-muted">{m.toast.detail}</span>
        </span>
      </div>
    </figure>
  );
}
