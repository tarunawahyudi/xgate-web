import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/ui/CtaButton";
import { Kicker } from "@/components/ui/SectionHeading";
import { contact } from "@/content/landing";
import { whatsappUrl } from "@/lib/links";
import { ContactForm } from "./ContactForm";

/**
 * Penutup halaman. Band bergradasi logo (satu-satunya pemakaian gradasi sebagai latar):
 * menandai titik keputusan. Teks putih di atas #183FB8 sampai #3B2FB0 lolos AA (>= 6:1).
 */
export function Contact() {
  const slotsLeft = 3 - site.pioneerSlotsFilled;
  return (
    <section id="kontak" aria-labelledby="kontak-title" className="pb-20 md:pb-28">
      <Container>
        <div className="on-dark relative overflow-hidden rounded-[28px] bg-[linear-gradient(125deg,#111A4A_0%,#183FB8_55%,#3B2FB0_100%)] px-5 py-12 text-white sm:px-10 md:py-16 lg:px-14">
          {/* Bilah besar samar di sudut: gema logo, bukan tekstur. */}
          <span
            aria-hidden="true"
            className="skew-blade pointer-events-none absolute -top-10 right-[8%] h-[140%] w-24 bg-white/[0.05]"
          />
          <span
            aria-hidden="true"
            className="skew-blade pointer-events-none absolute -top-10 right-[18%] h-[140%] w-10 bg-white/[0.04]"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            <div>
              <Kicker tone="dark">{contact.kicker}</Kicker>
              <h2 id="kontak-title" className="text-h2 mt-4 text-white">
                {contact.title}
              </h2>
              <p className="mt-5 text-brand-100">{contact.subtitle}</p>

              <ul className="mt-7 grid gap-2.5">
                {contact.outcomes.map((o) => (
                  <li key={o} className="flex items-center gap-3 font-semibold">
                    <svg viewBox="0 0 16 16" className="size-5 shrink-0 text-brand-300" fill="none" aria-hidden="true">
                      <path
                        d="m3.5 8.5 3 3 6-7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {o}
                  </li>
                ))}
              </ul>

              {slotsLeft > 0 && (
                <div className="mt-8 rounded-[16px] border border-white/20 bg-white/[0.06] p-5">
                  <p className="font-bold">{contact.pioneer.title}</p>
                  <p className="mt-1 text-[0.9375rem] text-brand-100">{contact.pioneer.text}</p>
                  <p className="mt-2 text-[0.8125rem] font-bold text-white">
                    {contact.pioneer.slots(site.pioneerSlotsFilled)}
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <CtaButton href={whatsappUrl()} cta="kontak-whatsapp" variant="light" whatsapp>
                  {contact.quick.whatsapp}
                </CtaButton>
                {site.calendarUrl && (
                  <CtaButton href={site.calendarUrl} cta="kontak-kalender" variant="ghost-dark">
                    {contact.quick.calendar}
                  </CtaButton>
                )}
              </div>
              <p className="mt-4 text-[0.9375rem] text-brand-100">
                {contact.quick.email}{" "}
                <a
                  href={`mailto:${site.email}`}
                  data-cta="kontak-email"
                  className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  {site.email}
                </a>
              </p>
            </div>

            <div className="rounded-[22px] bg-white p-5 text-ink shadow-panel sm:p-8 [&_:focus-visible]:outline-brand-600">
              <h3 className="text-h3">{contact.form.heading}</h3>
              <div className="mt-5">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
