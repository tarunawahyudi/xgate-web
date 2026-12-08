import { Knot } from "@/components/brand/Knot";
import { PulseLine } from "@/components/brand/PulseLine";
import { CarouselDots } from "@/components/ui/CarouselDots";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { problems } from "@/content/landing";

type Item = (typeof problems.items)[number];

function Visual({ item }: { item: Item }) {
  if (item.visual === "photo" && "photo" in item) {
    return (
      <Photo
        name={item.photo.name}
        alt={item.photo.alt}
        sizes="(min-width: 1024px) 340px, 80vw"
        className="aspect-[16/9] rounded-[14px]"
      />
    );
  }
  if (item.visual === "status") {
    return (
      <ul className="grid gap-2 rounded-[14px] border border-dashed border-line bg-paper p-3">
        {problems.statusMini.map((s) => (
          <li
            key={s.label}
            className="flex items-center justify-between gap-3 text-[0.875rem] font-semibold text-green-900"
          >
            {s.label}
            <Chip status={s.status}>{s.chip}</Chip>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="rounded-[14px] border border-dashed border-line bg-paper p-3 font-mono text-[0.75rem] leading-relaxed text-ink-muted">
      <div className="flex items-center justify-between gap-2">
        <span className="text-green-900">{problems.ticket.code}</span>
        <Chip status="held">{problems.ticket.status}</Chip>
      </div>
      {problems.ticket.lines.map((l) => (
        <p key={l} className="mt-1.5">
          {l}
        </p>
      ))}
    </div>
  );
}

/**
 * Empat "lembar diagnosis". Desktop: grid 2×2, kartu pertama menonjol (latar mint,
 * karena gejala paling umum). Mobile: carousel scroll-snap dengan peek + indikator titik.
 */
export function Problems() {
  return (
    <section id="masalah" aria-labelledby="masalah-title" className="bg-paper py-16 md:py-28">
      <Container>
        <SectionHeading id="masalah-title" eyebrow={problems.eyebrow} title={problems.title} />
      </Container>

      <ul
        id="gejala-list"
        aria-label={problems.carouselLabel}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 md:mx-auto md:grid md:max-w-[1200px] md:grid-cols-2 md:gap-5 md:overflow-visible md:px-6"
      >
        {problems.items.map((item, i) => (
          <li
            key={item.code}
            className={`relative w-[84%] shrink-0 snap-start rounded-[20px] border md:w-auto ${
              i === 0 ? "border-green-700/25 bg-mint-50 md:-rotate-[0.6deg]" : "border-line bg-white"
            } shadow-soft`}
          >
            {/* Penjepit papan klip */}
            <span
              aria-hidden="true"
              className="absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 rounded-b-[8px] rounded-t-[4px] bg-green-900/80"
            />
            <div className="flex items-center justify-between border-b border-dashed border-line px-5 pt-5 pb-3 font-mono text-[0.75rem] text-ink-muted">
              <span className="flex items-center gap-2 text-green-800">
                <Knot size="sm" tone={i === 0 ? "amber" : "green"} />
                {item.code}
              </span>
              {(item.visual === "status" || item.visual === "ticket") && <span>{problems.illustration}</span>}
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-[1fr_0.9fr] sm:items-start">
              <div>
                <h3 className="text-h3">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-muted">{item.text}</p>
              </div>
              <Visual item={item} />
            </div>
          </li>
        ))}
      </ul>
      <CarouselDots
        targetId="gejala-list"
        label={problems.carouselLabel}
        itemLabels={problems.items.map((it) => `Tampilkan ${it.code.toLowerCase()}`)}
        className="mt-3 md:hidden"
      />

      <Container className="mt-10 md:mt-14">
        <div className="flex flex-col items-start gap-5 md:flex-row md:items-center">
          <p className="text-h3 max-w-[32ch] text-green-900">{problems.closing}</p>
          <PulseLine className="md:flex-1" knots={false} align="start" />
        </div>
      </Container>
    </section>
  );
}
