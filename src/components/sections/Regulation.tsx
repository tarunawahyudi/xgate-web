import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { regulation } from "@/content/regulation";

/**
 * Band navy: satu-satunya section gelap selain kontak, untuk menandai "ini aturan, bukan promosi".
 * Setiap poin bertaut ke dokumen resmi JDIH Kemenkes.
 */
export function Regulation() {
  return (
    <section id="regulasi" aria-labelledby="regulasi-title" className="on-dark bg-navy-900 py-20 text-white md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.6fr] lg:gap-16">
          <SectionHeading id="regulasi-title" kicker={regulation.kicker} title={regulation.title} tone="dark">
            <p className="mt-5 font-semibold text-brand-100">{regulation.closing}</p>
          </SectionHeading>
          <ul className="grid gap-px overflow-hidden rounded-[20px] bg-white/12 sm:grid-cols-3">
            {regulation.points.map((p) => (
              <li key={p.code} className="flex flex-col bg-navy-900 p-6 sm:bg-white/[0.04]">
                <p className="text-sm font-bold text-brand-300">{p.code}</p>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-white/90">{p.text}</p>
                <a
                  href={p.source.href}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex min-h-11 items-center text-[0.8125rem] font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  {p.source.label}
                  <span className="sr-only"> (PDF, membuka tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
