import { ExternalLink } from "lucide-react";
import { FounderSilhouette } from "@/components/brand/FounderSilhouette";
import { LogoMark } from "@/components/brand/LogoMark";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { about } from "@/content/landing";
import { asset } from "@/lib/links";

/** Kartu ID tenaga kesehatan dengan "lanyard" CSS: siapa yang bertanggung jawab, terlihat jelas. */
function IdCard() {
  return (
    <div className="relative mx-auto w-[min(300px,82vw)] pt-24">
      {/* Lanyard */}
      <span aria-hidden="true" className="absolute top-0 left-1/2 h-24 w-9 -translate-x-1/2 overflow-hidden">
        <span className="absolute inset-y-0 left-0 w-[14px] -skew-x-[14deg] bg-green-700" />
        <span className="absolute inset-y-0 right-0 w-[14px] skew-x-[14deg] bg-green-600" />
      </span>
      <span
        aria-hidden="true"
        className="absolute top-[5.5rem] left-1/2 h-6 w-12 -translate-x-1/2 rounded-[6px] border-2 border-green-900/30 bg-[#CFD8D5]"
      />
      <div className="relative -rotate-2 overflow-hidden rounded-[22px] border border-line bg-white shadow-lift transition-transform duration-500 hover:rotate-0">
        <span
          aria-hidden="true"
          className="absolute top-3 left-1/2 h-2 w-14 -translate-x-1/2 rounded-full bg-paper ring-1 ring-line"
        />
        <div className="flex items-center justify-between bg-grad-deep px-4 pt-7 pb-3">
          <span className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.08em] text-mint-100">
            <LogoMark tone="white" className="size-5" />
            {about.card.org}
          </span>
          <span className="font-mono text-[0.6875rem] text-mint-100">{about.card.id}</span>
        </div>
        <div className="p-4">
          <div className="aspect-[6/7] overflow-hidden rounded-[14px] border border-line">
            {site.founder.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={asset(site.founder.photo)}
                alt={about.photoAlt}
                width={480}
                height={560}
                loading="lazy"
                className="size-full object-cover"
              />
            ) : (
              <FounderSilhouette className="size-full" />
            )}
          </div>
          <p className="mt-4 text-lg font-extrabold text-green-900">{site.founder.name}</p>
          <p className="text-[0.9375rem] text-ink-muted">{site.founder.role}</p>
          <p className="mt-3 border-t border-dashed border-line pt-3 font-mono text-[0.6875rem] tracking-[0.06em] text-green-800">
            {about.card.label}
          </p>
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="tentang" aria-labelledby="tentang-title" className="bg-white py-16 md:py-28">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <IdCard />
        <div>
          <SectionHeading id="tentang-title" eyebrow={about.eyebrow} title={about.title} />
          <p className="measure mt-6 text-lg leading-relaxed text-ink">{about.bio}</p>
          {site.founder.linkedin && (
            <a
              href={site.founder.linkedin}
              target="_blank"
              rel="noopener"
              data-cta="about-linkedin"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-[12px] border border-line px-4 font-semibold text-green-800 transition hover:border-green-700 hover:bg-mint-50"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              {about.linkedin}
            </a>
          )}
        </div>
      </Container>
    </section>
  );
}
