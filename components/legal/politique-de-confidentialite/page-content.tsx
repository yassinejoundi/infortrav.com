import { LegalDocument } from "@/components/legal/legal-document";
import { CollectedDataSection, CookiesSection, PurposeSection, RecipientsSection, RetentionSection, RightsSection } from "./sections";

const sections = [
  { id: "donnees-collectees", label: "Données recueillies" },
  { id: "utilisation", label: "Utilisation des données" },
  { id: "destinataires", label: "Destinataires et prestataires" },
  { id: "conservation", label: "Conservation des demandes" },
  { id: "vos-droits", label: "Vos droits" },
  { id: "cookies", label: "Cookies et navigation" },
];

export function PrivacyPage() {
  return (
    <LegalDocument
      title="Politique de confidentialité"
      introduction="Cette page explique quelles informations le formulaire de devis recueille, pourquoi elles sont utilisées et comment demander l’accès à vos données."
      sections={sections}
    >
      <CollectedDataSection />
      <PurposeSection />
      <RecipientsSection />
      <RetentionSection />
      <RightsSection />
      <CookiesSection />
    </LegalDocument>
  );
}
