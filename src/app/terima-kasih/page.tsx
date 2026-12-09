import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/ui/CtaButton";
import { thanks } from "@/content/legal";
import { whatsappUrl } from "@/lib/links";

export const metadata: Metadata = {
  title: "Terima kasih",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return (
    <section aria-labelledby="terima-kasih-title" className="bg-paper pt-36 pb-20 md:pt-44">
      <Container className="max-w-[880px]!">
        <h1 id="terima-kasih-title" className="text-display">
          {thanks.title}
        </h1>
        <p className="mt-5 text-lg text-ink-soft">{thanks.text}</p>
        <p className="mt-2 text-[0.9375rem] text-ink-soft">{thanks.waNote}</p>

        <h2 className="mt-12 text-[0.9375rem] font-bold">{thanks.stepsTitle}</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {thanks.steps.map((s) => (
            <li key={s.code} className="rounded-[20px] border border-line bg-white p-5">
              <span className="grid size-8 place-items-center rounded-[9px] bg-brand-700 text-[0.8125rem] font-extrabold text-white">
                {s.code}
              </span>
              <p className="mt-3 font-bold">{s.title}</p>
              <p className="mt-1 text-[0.9375rem] text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CtaButton href={whatsappUrl()} cta="thanks-whatsapp" size="lg" whatsapp>
            {thanks.whatsapp}
          </CtaButton>
          <CtaButton href="/" cta="thanks-home" variant="secondary" size="lg">
            {thanks.back}
          </CtaButton>
        </div>
      </Container>
    </section>
  );
}
