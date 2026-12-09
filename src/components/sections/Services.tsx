import { Icon3D } from "@/components/brand/Icon3D";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/landing";

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-brand-700" fill="none" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Kolom kiri tiap tahap: label tahap, nama, durasi. Lebar tetap supaya kedua tahap sejajar. */
function PhaseHead({
  id,
  label,
  name,
  note,
  tone,
}: {
  id: string;
  label: string;
  name: string;
  note: string;
  tone: "blue" | "violet";
}) {
  return (
    <header>
      <p className={`text-sm font-bold ${tone === "violet" ? "text-violet-600" : "text-brand-700"}`}>{label}</p>
      <h3 id={id} className="mt-1 text-[1.5rem] leading-tight font-extrabold">
        {name}
      </h3>
      <p className="mt-2 text-[0.9375rem] text-ink-soft">{note}</p>
    </header>
  );
}

/**
 * Ruang lingkup dalam dua tahap, masing-masing satu baris penuh dengan kolom kiri 320px.
 * Tahap 1 (biru) = sekali jalan, tiga pekerjaan berurutan dibaca kiri ke kanan.
 * Tahap 2 (indigo) = berkelanjutan, empat pekerjaan rutin dalam grid 2×2.
 * Warna ikon membedakan tahap, bukan dekorasi.
 */
export function Services() {
  const [impl, care] = services.phases;
  return (
    <section id="layanan" aria-labelledby="layanan-title" className="bg-paper py-20 md:py-28">
      <Container>
        <SectionHeading id="layanan-title" kicker={services.kicker} title={services.title} layout="split">
          <p className="text-ink-soft">{services.text}</p>
        </SectionHeading>

        <div className="mt-12 grid gap-6 lg:mt-14">
          {/* Tahap 1 */}
          <article
            aria-labelledby="tahap-1"
            className="grid gap-8 rounded-[24px] border border-line bg-white p-6 sm:p-8 lg:grid-cols-[300px_1fr] lg:gap-12 lg:p-10"
          >
            <div className="flex flex-col">
              <PhaseHead id="tahap-1" label={impl.label} name={impl.name} note={impl.note} tone="blue" />
              <div className="mt-6 rounded-[16px] bg-brand-50 p-5 lg:mt-auto">
                <h4 className="text-[0.9375rem] font-bold">{impl.deliverablesLabel}</h4>
                <ul className="mt-3 grid gap-2">
                  {impl.deliverables.map((d) => (
                    <li key={d} className="flex gap-2.5 text-[0.9375rem] leading-snug text-ink">
                      <Check />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <ol className="grid gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
              {impl.items.map((it, i) => (
                <li key={it.title} className="group md:px-7 md:first:pl-0 md:last:pr-0">
                  <div className="flex items-center gap-3">
                    <Icon3D name={it.icon} tone="blue" tile size={56} />
                    <span className="text-sm font-bold text-ink-soft" aria-hidden="true">
                      0{i + 1}
                    </span>
                  </div>
                  <h4 className="mt-5 text-[1.0625rem] font-bold text-ink">{it.title}</h4>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{it.text}</p>
                </li>
              ))}
            </ol>
          </article>

          {/* Tahap 2 */}
          <article
            aria-labelledby="tahap-2"
            className="grid gap-8 rounded-[24px] border border-line bg-white p-6 sm:p-8 lg:grid-cols-[300px_1fr] lg:gap-12 lg:p-10"
          >
            <div className="flex flex-col">
              <PhaseHead id="tahap-2" label={care.label} name={care.name} note={care.note} tone="violet" />
              <figure className="mt-6">
                <Photo
                  name="nurse-cathlab"
                  alt={services.photoAlt}
                  sizes="(min-width: 1024px) 300px, 90vw"
                  className="aspect-[4/3] rounded-[16px]"
                  imgClassName="object-[50%_40%]"
                />
                <figcaption className="mt-3 text-[0.875rem] leading-snug font-semibold text-ink">
                  {services.photoCaption}
                </figcaption>
              </figure>
            </div>
            <ul className="grid gap-px self-start overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2 [&>li]:bg-white">
              {care.items.map((it) => (
                <li key={it.title} className="group p-6 sm:p-7">
                  <Icon3D name={it.icon} tone="violet" tile size={56} />
                  <h4 className="mt-5 text-[1.0625rem] font-bold text-ink">{it.title}</h4>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{it.text}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  );
}
