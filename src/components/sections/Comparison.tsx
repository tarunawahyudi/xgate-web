import { Container } from "@/components/ui/Container";
import { beforeAfter } from "@/content/landing";
import { BeforeAfterCompare } from "./BeforeAfter";

export function Comparison() {
  return (
    <section id="perbandingan" aria-labelledby="perbandingan-title" className="bg-white py-16 md:py-24">
      <Container>
        <h2 id="perbandingan-title" className="text-h2 max-w-[22ch]">
          {beforeAfter.title}
        </h2>
        <BeforeAfterCompare />
      </Container>
    </section>
  );
}
