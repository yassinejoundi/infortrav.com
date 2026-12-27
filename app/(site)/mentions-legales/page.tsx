import type { Metadata } from "next";
import { LegalNoticePage } from "@/components/legal/mentions-legales/page-content";
import { routes, siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Informations sur l’éditeur, l’hébergement et les contenus du site ${siteName}.`,
  alternates: { canonical: routes.legalNotice },
};

export default function Page() {
  return <LegalNoticePage />;
}
