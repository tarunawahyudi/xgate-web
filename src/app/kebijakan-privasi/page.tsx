import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { privacy } from "@/content/legal";
import { absoluteUrl, ogImage } from "@/lib/seo";

const path = "/kebijakan-privasi/";

export const metadata: Metadata = {
  title: privacy.title,
  description: privacy.description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: { ...ogImage, url: absoluteUrl(path), title: privacy.title, description: privacy.description },
};

export default function Page() {
  return <LegalPage title={privacy.title} intro={privacy.intro} sections={privacy.sections} path={path} />;
}
