import { Icon3D } from "@/components/brand/Icon3D";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/landing";

/**
 * Ruang lingkup dalam dua tahap. Tahap 1 (biru) = sekali jalan, Tahap 2 (indigo) = berkelanjutan.
 * Warna ikon membedakan tahap, bukan dekorasi. Tahap 2 lebih lebar karena itulah
 * pembeda layanan dari penjualan aplikasi.
 */
export function Services() {
  const [impl, care] = services.phases;
  return (
    <section id="layanan" aria-labelledby="layanan-title" className="bg-paper py-20 md:py-28">
      <Container>
        <SectionHeading id="layanan-title" kicker={services.kicker} title={services.title}>
          <p className="measure mt-5 text-ink-soft">{services.text}</p>
        </SectionHeading>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.35fr] lg:gap-8">
          {/* Tahap 1 */}
          <article
            aria-labelledby="tahap-1"
            className="flex flex-col rounded-[24px] border border-line bg-white p-6 sm:p-8"
          >
            <header className="border-b border-line pb-5">
              <p className="text-sm font-bold text-brand-700">{impl.label}</p>
              <h3 id="tahap-1" className="text-h3 mt-1">
                {impl.name}
              </h3>
              <p className="mt-1 text-[0.875rem] text-ink-soft">{impl.note}</p>
            </header>
            <ol className="mt-2">
              {impl.items.map((it) => (
                <li key={it.title} className="group flex gap-5 border-b border-line py-6 last:border-b-0 last:pb-0">
                  <Icon3D name={it.icon} tone={impl.tone} tile size={60} />
                  <div>
                    <h4 className="font-bold text-ink">{it.title}</h4>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">{it.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 rounded-[16px] bg-brand-50 p-5 lg:mt-auto">
              <h4 className="text-[0.9375rem] font-bold">{impl.deliverablesLabel}</h4>
              <ul className="mt-3 grid gap-2">
                {impl.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5 text-[0.9375rem] text-ink">
                    <svg
                      viewBox="0 0 16 16"
                      className="mt-1 size-4 shrink-0 text-brand-700"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="m3.5 8.5 3 3 6-7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Tahap 2 */}
          <article aria-labelledby="tahap-2" className="overflow-hidden rounded-[24px] border border-line bg-white">
            <header className="p-6 pb-5 sm:p-8 sm:pb-5">
              <p className="text-sm font-bold text-violet-600">{care.label}</p>
              <h3 id="tahap-2" className="text-h3 mt-1">
                {care.name}
              </h3>
              <p className="mt-1 text-[0.875rem] text-ink-soft">{care.note}</p>
            </header>
            <figure className="relative mx-6 sm:mx-8">
              <Photo
                name="nurse-cathlab"
                alt={services.photoAlt}
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="aspect-[16/7] rounded-[16px]"
                imgClassName="object-[50%_40%]"
              />
              <figcaption className="mt-3 text-[0.875rem] font-semibold text-ink">{services.photoCaption}</figcaption>
            </figure>
            <ul className="mt-6 grid gap-px border-t border-line bg-line sm:grid-cols-2 [&>li]:bg-white">
              {care.items.map((it) => (
                <li key={it.title} className="group flex gap-4 p-6 sm:p-7">
                  <Icon3D name={it.icon} tone={care.tone} tile size={56} />
                  <div>
                    <h4 className="font-bold text-ink">{it.title}</h4>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">{it.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
