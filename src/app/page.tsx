import { PulseLine } from "@/components/brand/PulseLine";
import { About } from "@/components/sections/About";
import { Audience } from "@/components/sections/Audience";
import { Benefits } from "@/components/sections/Benefits";
import { Comparison } from "@/components/sections/Comparison";
import { Demo } from "@/components/sections/Demo";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pioneer } from "@/components/sections/Pioneer";
import { Problems } from "@/components/sections/Problems";
import { Process } from "@/components/sections/Process";
import { Regulation } from "@/components/sections/Regulation";
import { Security } from "@/components/sections/Security";
import { Container } from "@/components/ui/Container";
import { JsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";

/** Pemisah garis denyut antar-section yang berlatar sama. */
function Divider({ bg = "bg-paper" }: { bg?: string }) {
  return (
    <div aria-hidden="true" className={bg}>
      <Container>
        <PulseLine />
      </Container>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={[serviceJsonLd(), faqJsonLd()]} />
      <Hero />
      <Audience />
      <Problems />
      <Regulation />
      <HowItWorks />
      <Demo />
      <Benefits />
      <Comparison />
      <Divider bg="bg-white" />
      <Security />
      <Process />
      <Pioneer />
      <About />
      <Faq />
      <FinalCta />
    </>
  );
}
