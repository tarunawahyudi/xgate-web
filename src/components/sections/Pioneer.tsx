import { EcgGrid, Glow } from "@/components/brand/EcgGrid";
import { Knot } from "@/components/brand/Knot";
import { Wristband } from "@/components/brand/Wristband";
import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/ui/CtaButton";
import { site } from "@/config/site";
import { pioneer as p } from "@/content/landing";
import { sectionHref } from "@/lib/links";

/** Menggantikan testimoni (tidak ada testimoni karangan). Tiga slot = kuota nyata program. */
export function Pioneer() {
  return (
    <section id="mitra-perintis" aria-labelledby="mitra-perintis-title" className="bg-paper py-12 md:py-20">
      <Container>
        <div className="on-dark relative overflow-hidden rounded-[28px] bg-grad-deep px-6 py-10 text-white sm:px-10 md:py-14">
          <EcgGrid tone="dark" />
          <Glow className="-top-40 -right-40" />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <Wristband tone="dark">{p.band}</Wristband>
              <h2 id="mitra-perintis-title" className="text-h2 mt-5 text-white">
                {p.title}
              </h2>
              <p className="measure mt-4 text-lg text-mint-100">
                {p.textLead} <strong className="font-bold text-white">{p.offer1}</strong> dan{" "}
                <strong className="font-bold text-white">{p.offer2}</strong>. {p.textTail}
              </p>
              <CtaButton href={sectionHref("kontak")} cta="pioneer-demo" variant="light" size="lg" className="mt-8">
                {p.cta}
              </CtaButton>
            </div>
            <ul className="grid gap-2.5" aria-label="Slot program">
              {p.slots.map((slot, i) => (
                <li
                  key={slot}
                  className="flex items-center justify-between rounded-[16px] border border-dashed border-white/25 bg-white/[0.06] px-4 py-3.5"
                >
                  <span className="flex items-center gap-3 font-mono text-[0.8125rem] tracking-[0.06em] text-mint-100">
                    <Knot size="sm" tone="mint" />
                    {slot}
                  </span>
                  <span className="rounded-full bg-mint-300/15 px-2.5 py-1 font-mono text-[0.75rem] text-mint-300">
                    {i < site.pioneerSlotsFilled ? p.slotFilled : p.slotOpen}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
