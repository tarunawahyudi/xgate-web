import type { Metadata } from "next";
import { EcgGrid } from "@/components/brand/EcgGrid";
import { PulseLine } from "@/components/brand/PulseLine";
import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/ui/CtaButton";
import { Accent, splitAccent } from "@/components/ui/SectionHeading";
import { thanks } from "@/content/legal";
import { whatsappUrl } from "@/lib/links";

export const metadata: Metadata = {
  title: "Terima kasih",
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  const [a, b, c] = splitAccent(thanks.title, thanks.accent);
  return (
    <section aria-labelledby="terima-kasih-title" className="relative overflow-hidden bg-paper pt-32 pb-20 md:pt-40">
      <EcgGrid />
      <Container className="relative max-w-[820px]!">
        <PulseLine className="mb-10" />
        <h1 id="terima-kasih-title" className="text-h1">
          {a}
          <Accent>{b}</Accent>
          {c}
        </h1>
        <p className="mt-5 text-lg text-ink-muted">{thanks.text}</p>
        <p className="mt-2 text-[0.9375rem] text-ink-muted">{thanks.waNote}</p>

        <h2 className="mt-12 font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
          {thanks.stepsTitle}
        </h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {thanks.steps.map((s) => (
            <li key={s.code} className="rounded-[20px] border border-line bg-white p-5">
              <span className="font-mono text-[0.75rem] text-green-700">{s.code}</span>
              <p className="mt-1.5 font-bold text-green-900">{s.title}</p>
              <p className="mt-1 text-[0.9375rem] text-ink-muted">{s.text}</p>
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
