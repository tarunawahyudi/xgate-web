import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/ui/CtaButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/content/faq";
import { whatsappUrl } from "@/lib/links";

/** Akordeon native <details>/<summary>: aksesibel tanpa JS. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-paper py-16 md:py-28">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
          <div className="mt-8 hidden rounded-[20px] border border-line bg-white p-6 lg:block">
            <p className="font-bold text-green-900">{faq.aside.title}</p>
            <p className="mt-1 text-[0.9375rem] text-ink-muted">{faq.aside.text}</p>
            <CtaButton href={whatsappUrl()} cta="faq-whatsapp" variant="secondary" whatsapp className="mt-4">
              {faq.aside.cta}
            </CtaButton>
          </div>
        </div>
        <div className="divide-y divide-line rounded-[20px] border border-line bg-white">
          {faq.items.map((item, i) => (
            <details key={item.q} className="faq group" name="faq">
              <summary className="flex min-h-16 list-none items-center justify-between gap-4 px-5 py-4 text-left font-bold text-green-900 transition-colors hover:text-green-700 sm:px-6 [&::-webkit-details-marker]:hidden">
                <span className="flex gap-3">
                  <span className="mt-0.5 font-mono text-[0.75rem] font-medium text-ink-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[1.0625rem] leading-snug">{item.q}</span>
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mint-50 text-green-700 transition-transform duration-300 group-open:rotate-45">
                  <Plus className="size-4" aria-hidden="true" strokeWidth={2.5} />
                </span>
              </summary>
              <div className="faq-body px-5 pb-5 pl-[3.25rem] sm:px-6 sm:pl-[3.5rem]">
                <p className="text-ink-muted">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
