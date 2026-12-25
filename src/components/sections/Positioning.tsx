import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { positioning } from "@/content/landing";

function Cross() {
  return (
    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-ink-soft/70" fill="none" aria-hidden="true">
      <path d="m4.5 4.5 7 7m0-7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-brand-700" fill="none" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Apa itu XGATE: solusi (software + layanan) vs bridging biasa. Perbandingan dibuat tabel sungguhan
 * karena isinya memang pasangan baris yang dibandingkan.
 * Foto dan tabel sama tinggi (items-stretch), jadi tidak ada ruang kosong di salah satu sisi.
 */
export function Positioning() {
  const [colA, colB] = positioning.compare.columns;
  return (
    <section id="mengapa" aria-labelledby="mengapa-title" className="pt-24 pb-20 md:pt-32 md:pb-28">
      <Container>
        <SectionHeading id="mengapa-title" kicker={positioning.kicker} title={positioning.title}>
          <p className="mt-5 max-w-[68ch] text-ink-soft">{positioning.text}</p>
        </SectionHeading>

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-[0.72fr_1.6fr] lg:gap-8">
          <Photo
            name="doctor-portrait"
            alt={positioning.photoAlt}
            sizes="(min-width: 1024px) 28vw, 90vw"
            className="hidden rounded-[24px] lg:block"
            imgClassName="absolute inset-0 object-[50%_22%]"
          />

          <div className="overflow-hidden rounded-[24px] border border-line bg-white">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Perbandingan {colA} dengan {colB}
              </caption>
              <thead className="hidden md:table-header-group">
                <tr>
                  <th scope="col" className="w-1/2 bg-paper px-6 py-5 text-[0.9375rem] font-bold text-ink-soft">
                    {colA}
                  </th>
                  <th scope="col" className="w-1/2 bg-brand-50 px-6 py-5 text-[0.9375rem] font-bold text-ink">
                    <span className="flex items-center gap-2.5">
                      <Logo variant="symbol" className="h-4 w-auto" />
                      {colB}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {positioning.compare.rows.map(([a, b]) => (
                  <tr key={a} className="grid border-t border-line first:border-t-0 md:table-row md:first:border-t">
                    <td className="px-5 pt-5 pb-2 align-top text-[0.9375rem] text-ink-soft md:px-6 md:py-5">
                      <span className="mb-1 block text-[0.75rem] font-bold md:hidden">{colA}</span>
                      <span className="flex gap-2.5">
                        <Cross />
                        {a}
                      </span>
                    </td>
                    <td className="bg-brand-50/60 px-5 pt-2 pb-5 align-top text-[0.9375rem] font-semibold text-ink md:bg-brand-50 md:px-6 md:py-5">
                      <span className="mb-1 block text-[0.75rem] font-bold text-brand-700 md:hidden">{colB}</span>
                      <span className="flex gap-2.5">
                        <Check />
                        {b}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
}
