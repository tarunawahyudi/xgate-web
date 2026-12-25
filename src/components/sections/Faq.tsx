import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/ui/CtaButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/content/faq";
import { whatsappUrl } from "@/lib/links";

/** Akordeon native <details>/<summary>: aksesibel tanpa JS. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-paper py-20 md:py-28">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-title" kicker={faq.kicker} title={faq.title} />
          <div className="mt-8 rounded-[20px] bg-brand-50 p-6">
            <p className="font-bold">{faq.aside.title}</p>
            <p className="mt-1 text-[0.9375rem] text-ink-soft">{faq.aside.text}</p>
            <CtaButton href={whatsappUrl()} cta="faq-whatsapp" variant="secondary" whatsapp className="mt-4">
              {faq.aside.cta}
            </CtaButton>
          </div>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faq.items.map((item) => (
            <details key={item.q} className="faq group" name="faq">
              <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-5 text-left font-bold transition-colors hover:text-brand-700 [&::-webkit-details-marker]:hidden">
                <span className="text-[1.0625rem] leading-snug">{item.q}</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong text-brand-700 transition group-open:rotate-45 group-open:border-brand-700 group-open:bg-brand-700 group-open:text-white">
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
                    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <div className="pr-14 pb-6">
                <p className="text-ink-soft">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
