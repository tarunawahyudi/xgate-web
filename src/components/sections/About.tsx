import { Logo } from "@/components/brand/Logo";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/SectionHeading";
import { about } from "@/content/landing";
import { asset } from "@/lib/links";

const initials = site.founder.name
  .split(" ")
  .map((w) => w[0])
  .slice(0, 2)
  .join("");

/**
 * Penanggung jawab nyata. Selama foto asli belum ada, tampil inisial
 * dengan label "Foto menyusul" (R-23: placeholder jujur, bukan foto stok).
 */
export function About() {
  return (
    <section id="tentang" aria-labelledby="tentang-title" className="bg-paper py-20 md:py-28">
      <Container>
        <div className="grid overflow-hidden rounded-[28px] border border-line bg-white md:grid-cols-[280px_1fr] lg:grid-cols-[340px_1fr]">
          <div className="relative flex min-h-[260px] flex-col items-center justify-center gap-3 bg-navy-900 p-8 text-white">
            <Logo variant="symbol" tone="white" className="absolute top-6 left-6 h-6 w-auto opacity-30" />
            {site.founder.photo ? (
              // Foto founder kecil dan statis; static export tanpa image optimizer.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={asset(site.founder.photo)}
                alt={`Foto ${site.founder.name}`}
                width={220}
                height={220}
                loading="lazy"
                className="size-44 rounded-[22px] object-cover"
              />
            ) : (
              <>
                <span
                  role="img"
                  aria-label={`Inisial ${site.founder.name}, foto belum tersedia`}
                  className="grid size-36 place-items-center rounded-[22px] bg-grad-brand text-5xl font-extrabold tracking-tight"
                >
                  {initials}
                </span>
                <span className="text-[0.8125rem] font-semibold text-brand-100">{about.photoPlaceholder}</span>
              </>
            )}
          </div>
          <div className="p-7 sm:p-10 lg:p-14">
            <Kicker>{about.kicker}</Kicker>
            <h2 id="tentang-title" className="text-h2 mt-4">
              {about.title}
            </h2>
            <p className="measure mt-5 text-ink-soft">{about.bio}</p>
            <p className="mt-6 text-lg font-bold text-ink">{about.promise}</p>
            <p className="mt-6 text-[0.9375rem]">
              <span className="font-bold">{site.founder.name}</span>
              <span className="text-ink-soft">, {site.founder.role}</span>
            </p>
            {site.founder.linkedin && (
              <a
                href={site.founder.linkedin}
                target="_blank"
                rel="noopener"
                className="mt-3 inline-flex min-h-11 items-center font-semibold text-brand-700 underline underline-offset-4"
              >
                {about.linkedin}
              </a>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
