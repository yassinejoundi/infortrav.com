import { ConstructionFieldwork } from "@/components/services/construction/fieldwork";
import { ConstructionFilm } from "@/components/services/construction/film";
import { ConstructionHero, heroPhoto, heroTitle } from "@/components/services/construction/hero";
import { ConstructionPreparation } from "@/components/services/construction/preparation";
import { ConstructionQuestions } from "@/components/services/construction/questions";
import { ConstructionQuote } from "@/components/services/construction/quote";
import { ConstructionScope } from "@/components/services/construction/scope";
import { ServiceReveal } from "@/components/services/reveal";
import { serviceMetadata } from "@/lib/service-metadata";
import { serviceHref } from "@/lib/services";
import "@/components/services/construction/construction.css";

export const metadata = serviceMetadata(
  heroTitle,
  "Construction neuve pour un logement ou un local professionnel. Découvrez les éléments à préciser pour demander un devis de construction à INFOR TRAV.",
  serviceHref("construction"),
  heroPhoto,
);

export default function ConstructionPage() {
  return (
    <ServiceReveal>
      <div className="construction-page">
        <ConstructionHero />
        <ConstructionScope />
        <ConstructionFieldwork />
        <ConstructionFilm />
        <ConstructionPreparation />
        <ConstructionQuestions />
        <ConstructionQuote />
      </div>
    </ServiceReveal>
  );
}
