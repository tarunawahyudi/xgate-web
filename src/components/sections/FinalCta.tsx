import { CalendarDays, Mail } from "lucide-react";
import { EcgGrid } from "@/components/brand/EcgGrid";
import { ecgPath } from "@/components/brand/ecg";
import { Container } from "@/components/ui/Container";
import { CheckKnot } from "@/components/ui/CheckKnot";
import { CtaButton } from "@/components/ui/CtaButton";
import { Accent, splitAccent } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { contact } from "@/content/landing";
import { whatsappUrl } from "@/lib/links";
import { ContactForm } from "./ContactForm";

const BIG_TRACE = ecgPath(1600, 110, [260, 760, 1260]);

export function FinalCta() {
  const [a, b, c] = splitAccent(contact.title, contact.titleAccent);
  return (
    <section
      id="kontak"
      aria-labelledby="kontak-title"
      className="on-dark relative overflow-hidden bg-grad-deep py-16 text-white md:py-28"
    >
      <EcgGrid tone="dark" />
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-6 hidden h-56 w-full opacity-25 lg:block"
      >
        <path
          d={BIG_TRACE}
          pathLength={1}
          className="cta-trace"
          fill="none"
          stroke="#6EE7B7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <Container className="relative">
        <div className="max-w-[46rem]">
          <h2 id="kontak-title" className="text-h2 text-white">
            {a}
            <Accent>{b}</Accent>
            {c}
          </h2>
          <p className="measure mt-4 text-lg text-mint-100">{contact.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[1.45fr_1fr] lg:gap-6">
          <div className="rounded-[28px] bg-white p-5 text-ink shadow-lift sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-dashed border-line pb-4">
              <h3 className="text-h3">{contact.form.heading}</h3>
              <span className="hidden font-mono text-[0.6875rem] text-ink-muted sm:inline">{contact.form.code}</span>
            </div>
            <ContactForm />
          </div>

          <div className="flex flex-col gap-4 rounded-[28px] border border-white/15 bg-white/[0.06] p-6 sm:p-8">
            <h3 className="text-h3 text-white">{contact.quick.title}</h3>
            <p className="text-mint-100">{contact.quick.text}</p>
            <div className="mt-2 rounded-[18px] border border-dashed border-white/20 p-4">
              <p className="font-mono text-[0.6875rem] tracking-[0.08em] text-mint-300">
                {contact.quick.outcomesTitle}
              </p>
              <ul className="mt-3 grid gap-2.5">
                {contact.quick.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5 text-[0.9375rem] text-white">
                    <CheckKnot tone="mint" className="mt-0.5 size-5" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
            <CtaButton
              href={whatsappUrl()}
              cta="contact-whatsapp"
              variant="light"
              size="lg"
              whatsapp
              className="mt-2 w-full"
            >
              {contact.quick.whatsapp}
            </CtaButton>
            {site.calendarUrl && (
              <CtaButton
                href={site.calendarUrl}
                cta="contact-calendar-demo"
                variant="ghost-dark"
                size="lg"
                className="w-full"
              >
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="size-5" aria-hidden="true" />
                  {contact.quick.calendar}
                </span>
              </CtaButton>
            )}
            <p className="mt-auto flex flex-wrap items-center gap-x-2 pt-4 text-[0.9375rem] text-mint-100">
              <Mail className="size-4" aria-hidden="true" />
              {contact.quick.email}
              <a
                href={`mailto:${site.email}`}
                data-cta="contact-email"
                className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                {site.email}
              </a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
