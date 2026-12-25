import { Audience } from "@/components/sections/Audience";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Flow } from "@/components/sections/Flow";
import { Hero } from "@/components/sections/Hero";
import { Positioning } from "@/components/sections/Positioning";
import { Problems } from "@/components/sections/Problems";
import { Process } from "@/components/sections/Process";
import { Regulation } from "@/components/sections/Regulation";
import { Security } from "@/components/sections/Security";
import { JsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";

/*
 * Urutan mengikuti pertanyaan pimpinan faskes:
 * apa ini (hero) → apakah untuk kami → apa saja yang termasuk →
 * bagaimana datanya mengalir → berapa lama → kenapa harus sekarang → amankah →
 * pertanyaan sisa → bicara.
 */
export default function Home() {
  return (
    <>
      <JsonLd data={[serviceJsonLd(), faqJsonLd()]} />
      <Hero />
      <Positioning />
      {/* Kandidat: pemilik brand akan memilih antara Positioning dan Audience, atau memakai keduanya. */}
      <Audience />
      {/* Kandidat: section Masalah, posisi final ditentukan pemilik brand. */}
      <Problems />
      <Flow />
      <Process />
      <Regulation />
      <Security />
      <Faq />
      <Contact />
    </>
  );
}
