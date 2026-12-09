import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Flow } from "@/components/sections/Flow";
import { Hero } from "@/components/sections/Hero";
import { Positioning } from "@/components/sections/Positioning";
import { Process } from "@/components/sections/Process";
import { Regulation } from "@/components/sections/Regulation";
import { Security } from "@/components/sections/Security";
import { Services } from "@/components/sections/Services";
import { JsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";

/*
 * Urutan mengikuti pertanyaan pimpinan faskes:
 * apa ini (hero) → kenapa layanan, bukan aplikasi → apa saja yang dikerjakan →
 * bagaimana datanya mengalir → berapa lama → kenapa harus sekarang → amankah →
 * siapa yang bertanggung jawab → pertanyaan sisa → bicara.
 */
export default function Home() {
  return (
    <>
      <JsonLd data={[serviceJsonLd(), faqJsonLd()]} />
      <Hero />
      <Positioning />
      <Services />
      <Flow />
      <Process />
      <Regulation />
      <Security />
      <About />
      <Faq />
      <Contact />
    </>
  );
}
