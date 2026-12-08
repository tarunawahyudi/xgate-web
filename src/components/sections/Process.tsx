import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps as p } from "@/content/landing";

/**
 * Timeline 5 tahap tersambung garis denyut: horizontal di desktop, vertikal di mobile.
 * Durasi ditulis monospace seperti catatan klinis.
 */
export function Process() {
  return (
    <section id="proses" aria-labelledby="proses-title" className="relative overflow-hidden bg-paper py-16 md:py-28">
      <div aria-hidden="true" className="ecg-paper ecg-fade pointer-events-none absolute inset-0" />
      <Container className="relative">
        <SectionHeading id="proses-title" eyebrow={p.eyebrow} title={p.title} />

        <div data-beat="" className="relative mt-12">
          <span
            aria-hidden="true"
            className="beat-seg absolute top-[19px] right-[10%] left-[10%] hidden h-[2px] origin-left bg-green-500 lg:block"
          />
          <span
            aria-hidden="true"
            className="beat-seg-y absolute top-5 bottom-10 left-[19px] w-[2px] origin-top bg-green-500 lg:hidden"
          />
          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-5">
            {p.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[40px_1fr] content-start gap-4 lg:grid-cols-1 lg:gap-5">
                <span
                  className={`relative z-10 grid size-10 place-items-center rounded-full border-2 font-mono text-[0.8125rem] font-medium lg:mx-auto ${
                    i === 0 ? "border-green-700 bg-green-700 text-white" : "border-green-500 bg-white text-green-900"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="lg:text-center">
                  <p className="inline-block rounded-full bg-mint-100 px-2.5 py-1 font-mono text-[0.6875rem] font-medium tracking-[0.06em] text-green-900">
                    {step.duration}
                  </p>
                  <h3 className="text-h3 mt-2.5">{step.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] text-ink-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
