import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { terms } from "@/content/legal";
import { absoluteUrl, ogImage } from "@/lib/seo";

const path = "/syarat-ketentuan/";

export const metadata: Metadata = {
  title: terms.title,
  description: terms.description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: { ...ogImage, url: absoluteUrl(path), title: terms.title, description: terms.description },
};

export default function Page() {
  return <LegalPage title={terms.title} intro={terms.intro} sections={terms.sections} path={path} />;
}
