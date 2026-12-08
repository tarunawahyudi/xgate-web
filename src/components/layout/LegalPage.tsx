import { Wristband } from "@/components/brand/Wristband";
import { Container } from "@/components/ui/Container";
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
    <article className="bg-paper pt-28 pb-20 md:pt-36">
      <JsonLd data={breadcrumbJsonLd([{ name: title, path }])} />
      <Container className="max-w-[760px]!">
        <Wristband>{`DIPERBARUI · ${legalUpdated.toUpperCase()}`}</Wristband>
        <h1 className="text-h1 mt-5">{title}</h1>
        <p className="mt-5 text-lg text-ink-muted">{intro}</p>
        <div className="mt-10 divide-y divide-dashed divide-line rounded-[20px] border border-line bg-white">
          {sections.map((s, i) => (
            <section key={s.heading} aria-labelledby={`s-${i}`} className="p-5 sm:p-7">
              <h2 id={`s-${i}`} className="text-h3">
                <span className="mr-2 font-mono text-[0.8125rem] font-medium text-ink-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.heading}
              </h2>
              {s.body.map((p) => (
                <p key={p} className="mt-2.5 text-ink-muted">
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
