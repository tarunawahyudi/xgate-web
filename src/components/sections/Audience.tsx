import { Knot } from "@/components/brand/Knot";
import { Container } from "@/components/ui/Container";
import { audience } from "@/content/landing";

/** Pengganti "logo klien": jenis faskes yang dilayani, tanpa klaim klien fiktif. */
export function Audience() {
  return (
    <section aria-label={audience.label} className="border-y border-line bg-white">
      <Container className="py-7 md:py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
          <p className="shrink-0 font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
            {audience.label}
          </p>
          <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            {audience.items.map((item) => (
              <li
                key={item}
                className="flex shrink-0 snap-start items-center gap-2 rounded-full border border-line bg-paper py-2 pr-4 pl-3 text-[0.9375rem] font-bold whitespace-nowrap text-green-900"
              >
                <Knot size="sm" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-[0.9375rem] text-ink-muted italic">{audience.note}</p>
      </Container>
    </section>
  );
}
