import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/SectionHeading";
import { legalUpdated } from "@/content/legal";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";

type Props = {
  title: string;
  intro: string;
  path: string;
  sections: { heading: string; body: string[] }[];
};

export function LegalPage({ title, intro, path, sections }: Props) {
  return (
    <article className="bg-paper pt-32 pb-20 md:pt-40">
      <JsonLd data={breadcrumbJsonLd([{ name: title, path }])} />
      <Container className="max-w-[800px]!">
        <Kicker>{`Diperbarui ${legalUpdated}`}</Kicker>
        <h1 className="text-display mt-4">{title}</h1>
        <p className="mt-5 text-lg text-ink-soft">{intro}</p>
        <div className="mt-10 divide-y divide-line rounded-[24px] border border-line bg-white">
          {sections.map((s, i) => (
            <section key={s.heading} aria-labelledby={`s-${i}`} className="p-6 sm:p-8">
              <h2 id={`s-${i}`} className="text-h3">
                {s.heading}
              </h2>
              {s.body.map((p) => (
                <p key={p} className="mt-2.5 text-ink-soft">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
