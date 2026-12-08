import { LockKeyhole } from "lucide-react";
import { ecgPath } from "@/components/brand/ecg";
import { KnotIcon, NationalServerIcon, SimrsIcon } from "@/components/brand/StepIcons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { howItWorks } from "@/content/landing";
import { site } from "@/config/site";

const icons = [SimrsIcon, KnotIcon, NationalServerIcon];
const CONNECT = ecgPath(1000, 30, [300, 640]);

/**
 * Tiga langkah dihubungkan garis denyut (horizontal di desktop, vertikal di mobile).
 * Bentuknya alur data SIMRS → simpul → SATUSEHAT, bukan tiga kartu bernomor bulat.
 */
export function HowItWorks() {
  return (
    <section id="cara-kerja" aria-labelledby="cara-kerja-title" className="relative bg-white py-16 md:py-28">
      <Container>
        <SectionHeading
          id="cara-kerja-title"
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          accent={howItWorks.titleAccent}
          accentStyle="grad"
        />

        <div data-beat="" className="relative mt-14">
          {/* Penghubung desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="absolute inset-x-[8%] top-[22px] hidden h-[60px] w-[84%] overflow-visible lg:block"
          >
            <path
              d={CONNECT}
              pathLength={1}
              className="beat-path beat-slow"
              fill="none"
              stroke="var(--green-500)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {/* Penghubung mobile */}
          <span
            aria-hidden="true"
            className="beat-seg-y absolute top-8 bottom-24 left-[27px] w-[2px] origin-top bg-green-500 lg:hidden"
          />

          <ol className="relative grid gap-10 lg:grid-cols-3 lg:gap-8">
            {howItWorks.steps.map((s, i) => {
              const Icon = icons[i];
              const tag = i === 1 ? site.productName.toUpperCase() : s.tag;
              return (
                <li key={s.title} className="grid grid-cols-[56px_1fr] content-start gap-5 lg:grid-cols-1 lg:gap-6">
                  <div className="relative z-10 grid size-14 place-items-center rounded-[16px] border border-line bg-white text-green-700 shadow-soft lg:mx-auto lg:size-[104px] lg:rounded-[28px]">
                    <Icon className="size-9 lg:size-14" />
                  </div>
                  <div className="lg:text-center">
                    <p className="font-mono text-[0.75rem] tracking-[0.08em] text-green-700">
                      {String(i + 1).padStart(2, "0")} · {tag}
                    </p>
                    <h3 className="text-h3 mt-2 lg:mx-auto lg:max-w-[18ch]">{s.title}</h3>
                    <p className="mt-2 text-[0.9375rem] text-ink-muted lg:mx-auto lg:max-w-[30ch]">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="mt-12 flex items-start gap-2.5 rounded-[14px] bg-mint-50 px-4 py-3 text-[0.875rem] text-green-900 md:mx-auto md:w-fit md:items-center">
          <LockKeyhole className="mt-0.5 size-4 shrink-0 text-green-700 md:mt-0" aria-hidden="true" strokeWidth={2} />
          {howItWorks.note}
        </p>
      </Container>
    </section>
  );
}
