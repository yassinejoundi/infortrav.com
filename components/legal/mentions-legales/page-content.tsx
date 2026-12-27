import { LegalDocument } from "@/components/legal/legal-document";
import { ExternalServicesSection, HostSection, PublisherSection, QuoteSection, RightsSection } from "./sections";

const sections = [
  { id: "editeur", label: "Éditeur du site" },
  { id: "hebergement", label: "Hébergement" },
  { id: "droits", label: "Droits sur les contenus" },
  { id: "services-externes", label: "Services et liens externes" },
  { id: "demandes-de-devis", label: "Demandes de devis" },
];

export function LegalNoticePage() {
  return (
    <LegalDocument
      title="Mentions légales"
      introduction="Retrouvez les informations relatives à l’éditeur, à l’hébergement et aux contenus du site INFOR TRAV."
      sections={sections}
    >
      <PublisherSection />
      <HostSection />
      <RightsSection />
      <ExternalServicesSection />
      <QuoteSection />
    </LegalDocument>
  );
}
