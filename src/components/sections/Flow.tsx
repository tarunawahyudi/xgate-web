import { Icon3D } from "@/components/brand/Icon3D";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { flow } from "@/content/landing";

/** Penghubung antar-simpul: dua bilah miring (motif logo) menunjuk arah aliran data. */
function Connector() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center py-1 lg:px-2 lg:py-0">
      <span className="flex rotate-90 gap-[3px] lg:rotate-0">
        <span className="h-4 w-1.5 skew-x-[30deg] rounded-[1px] bg-brand-600/40" />
        <span className="h-4 w-1.5 skew-x-[30deg] rounded-[1px] bg-brand-600/70" />
        <span className="h-4 w-1.5 skew-x-[30deg] rounded-[1px] bg-brand-600" />
      </span>
    </div>
  );
}

export function Flow() {
  return (
    <section id="cara-kerja" aria-labelledby="cara-kerja-title" className="py-20 md:py-28">
      <Container>
        <div className="rounded-[28px] bg-brand-50 px-5 py-12 sm:px-10 md:py-16">
          <SectionHeading id="cara-kerja-title" kicker={flow.kicker} title={flow.title} align="center" />

          <ol className="mt-12 grid items-stretch gap-2 lg:grid-cols-[1fr_auto_1.15fr_auto_1fr] lg:gap-0">
            {flow.nodes.map((n, i) => {
              const center = i === 1;
              return (
                <li key={n.name} className="contents">
                  {i > 0 && <Connector />}
                  <div
                    className={`group flex flex-col items-center rounded-[22px] p-6 text-center ${
                      center
                        ? "border border-brand-100 bg-white shadow-panel lg:-my-4 lg:py-10"
                        : "border border-white bg-white/70"
                    }`}
                  >
                    <Icon3D name={n.icon} size={center ? 92 : 76} tone={i === 2 ? "violet" : "blue"} />
                    <h3 className={`mt-4 font-extrabold ${center ? "text-xl" : "text-lg"}`}>{n.name}</h3>
                    <p className="mt-1 text-[0.875rem] text-ink-soft">{n.detail}</p>
                    <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
                      {n.points.map((p) => (
                        <li
                          key={p}
                          className={`rounded-full px-3 py-1 text-[0.8125rem] font-semibold ${
                            center ? "bg-brand-700 text-white" : "bg-brand-50 text-brand-800"
                          }`}
                        >
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-12 flex flex-col items-center text-center">
            <h3 className="text-[0.9375rem] font-bold text-ink">{flow.coverageLabel}</h3>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {flow.coverage.map((c) => (
                <li
                  key={c}
                  className="rounded-[10px] border border-brand-100 bg-white px-3.5 py-2 text-[0.9375rem] font-semibold text-ink"
                >
                  {c}
                </li>
              ))}
            </ul>
            <p className="measure mt-5 text-[0.9375rem] text-ink-soft">{flow.simrsNote}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
