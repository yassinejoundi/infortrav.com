import type { Metadata } from "next";
import { PrivacyPage } from "@/components/legal/politique-de-confidentialite/page-content";
import { routes, siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: `Comment ${siteName} traite les informations envoyées avec une demande de devis.`,
  alternates: { canonical: routes.privacy },
};

export default function Page() {
  return <PrivacyPage />;
}
