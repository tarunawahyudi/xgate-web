import { Container } from "@/components/ui/Container";
import { CtaButton } from "@/components/ui/CtaButton";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoFacade } from "@/components/ui/VideoFacade";
import { site } from "@/config/site";
import { common } from "@/content/common";
import { demo } from "@/content/landing";
import { sectionHref } from "@/lib/links";
import { DemoSimulation } from "./DemoSimulation";

/** Video (facade) jika demoVideoUrl diisi; jika belum, demo interaktif mini. */
export function Demo() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="relative bg-mint-50 py-16 md:py-28">
      <div aria-hidden="true" className="ecg-paper ecg-fade pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative">
        <SectionHeading id="demo-title" eyebrow={demo.eyebrow} title={demo.title}>
          <p className="measure mt-4 text-ink-muted md:text-lg">{demo.subtitle}</p>
        </SectionHeading>

        <div className="mt-10">
          {site.demoVideoUrl ? (
            <VideoFacade
              url={site.demoVideoUrl}
              title={demo.title}
              playLabel={demo.playVideo}
              poster={
                <Photo
                  name={demo.poster.name}
                  alt={demo.poster.alt}
                  sizes="(min-width: 1200px) 1152px, 100vw"
                  className="absolute! inset-0"
                />
              }
            />
          ) : (
            <DemoSimulation />
          )}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <p className="text-h3 text-green-900">{demo.cta}</p>
          <CtaButton href={sectionHref("kontak")} cta="demo-section-demo" className="shrink-0">
            {common.cta.demo}
          </CtaButton>
        </div>
      </Container>
    </section>
  );
}
