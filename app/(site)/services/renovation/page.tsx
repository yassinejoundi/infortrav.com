import { RenovationAccess } from "@/components/services/renovation/access";
import { RenovationFieldwork } from "@/components/services/renovation/fieldwork";
import { RenovationFilm } from "@/components/services/renovation/film";
import { RenovationHero, heroPhoto, heroTitle } from "@/components/services/renovation/hero";
import { RenovationPreparation } from "@/components/services/renovation/preparation";
import { RenovationQuote } from "@/components/services/renovation/quote";
import { RenovationScope } from "@/components/services/renovation/scope";
import { ServiceReveal } from "@/components/services/reveal";
import { serviceMetadata } from "@/lib/service-metadata";
import { serviceHref } from "@/lib/services";
import "@/components/services/renovation/renovation.css";

export const metadata = serviceMetadata(
  heroTitle,
  "Rénovez un logement ou réaménagez un local professionnel. Identifiez les pièces à reprendre et préparez votre devis de rénovation avec INFOR TRAV.",
  serviceHref("renovation"),
  heroPhoto,
);

export default function RenovationPage() {
  return (
    <ServiceReveal>
      <div className="renovation-page">
        <RenovationHero />
        <RenovationScope />
        <RenovationFieldwork />
        <RenovationFilm />
        <RenovationAccess />
        <RenovationPreparation />
        <RenovationQuote />
      </div>
    </ServiceReveal>
  );
}
