import { Icon3D } from "@/components/brand/Icon3D";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { flow } from "@/content/landing";

/** Panah arah aliran data: ke kanan di desktop, ke bawah di ponsel. */
function Arrow() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center py-2 lg:px-3 lg:py-0">
      <svg viewBox="0 0 40 16" className="h-4 w-10 rotate-90 text-brand-600 lg:rotate-0" fill="none">
        <path
          d="M1 8h36m-7-6 7 6-7 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function Check({ light }: { light?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`mt-[3px] size-4 shrink-0 ${light ? "text-brand-300" : "text-brand-700"}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Tiga simpul: fasilitas → XGATE → SATUSEHAT. Simpul tengah navy karena itulah
 * bagian yang kami kerjakan (satu titik fokus di section ini). Dua simpul lain putih bergaris.
 */
export function Flow() {
  return (
    <section id="cara-kerja" aria-labelledby="cara-kerja-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="cara-kerja-title" kicker={flow.kicker} title={flow.title} layout="split">
          <p className="text-ink-soft">{flow.simrsNote}</p>
        </SectionHeading>

        <ol className="mt-12 grid items-stretch lg:mt-14 lg:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
          {flow.nodes.map((n, i) => {
            const center = i === 1;
            return (
              <li key={n.name} className="contents">
                {i > 0 && <Arrow />}
                <div
                  className={`group flex flex-col rounded-[22px] p-6 sm:p-7 ${
                    center ? "on-dark bg-navy-900 text-white shadow-panel" : "border border-line bg-white"
                  }`}
                >
                  <Icon3D name={n.icon} size={center ? 64 : 56} tone={i === 2 ? "violet" : "blue"} />
                  <h3 className={`mt-5 text-xl font-extrabold ${center ? "text-white" : ""}`}>{n.name}</h3>
                  <p className={`mt-1 text-[0.9375rem] ${center ? "text-brand-100" : "text-ink-soft"}`}>{n.detail}</p>
                  <ul
                    className={`mt-5 grid gap-2 border-t pt-5 text-[0.9375rem] font-semibold ${
                      center ? "border-white/15" : "border-line"
                    }`}
                  >
                    {n.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <Check light={center} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex flex-col gap-4 rounded-[18px] bg-paper p-5 sm:p-6 lg:flex-row lg:items-center lg:gap-8">
          <h3 className="shrink-0 text-[0.9375rem] font-bold text-ink">{flow.coverageLabel}</h3>
          <ul className="flex flex-wrap gap-2">
            {flow.coverage.map((c) => (
              <li
                key={c}
                className="rounded-[10px] border border-line bg-white px-3.5 py-2 text-[0.9375rem] font-semibold text-ink"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
