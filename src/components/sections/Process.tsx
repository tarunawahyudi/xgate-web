import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/landing";

/**
 * Lima tahapan nyata dengan durasi. Garis horizontal di desktop, vertikal di ponsel.
 * Langkah terakhir berwarna indigo: itu tahap berkelanjutan (Tahap 2 di section Layanan).
 */
export function Process() {
  const last = processSteps.steps.length - 1;
  return (
    <section id="tahapan" aria-labelledby="tahapan-title" className="bg-paper py-20 md:py-28">
      <Container>
        <SectionHeading id="tahapan-title" kicker={processSteps.kicker} title={processSteps.title} />
        <ol className="relative mt-12 grid gap-0 lg:grid-cols-5 lg:gap-6">
          {processSteps.steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 pb-9 last:pb-0 lg:block lg:pb-0">
              {/* garis penghubung */}
              {i < last && (
                <span
                  aria-hidden="true"
                  className="absolute top-8 bottom-0 left-[15px] w-px bg-line-strong lg:top-[15px] lg:right-[-24px] lg:bottom-auto lg:left-10 lg:h-px lg:w-auto"
                />
              )}
              <span
                aria-hidden="true"
                className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-[9px] text-[0.8125rem] font-extrabold ${
                  i === last ? "bg-violet-600 text-white" : "bg-brand-700 text-white"
                }`}
              >
                {i + 1}
              </span>
              <div className="lg:mt-5">
                <p className={`text-[0.8125rem] font-bold ${i === last ? "text-violet-600" : "text-brand-700"}`}>
                  {s.duration}
                </p>
                <h3 className="mt-1 text-[1.0625rem] font-bold">{s.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
