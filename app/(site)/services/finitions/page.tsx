import { FinishesCoordination } from "@/components/services/finitions/coordination";
import { FinishesFieldwork } from "@/components/services/finitions/fieldwork";
import { FinishesFilm } from "@/components/services/finitions/film";
import { FinishesHero, heroPhoto, heroTitle } from "@/components/services/finitions/hero";
import { FinishesPreparation } from "@/components/services/finitions/preparation";
import { FinishesQuote } from "@/components/services/finitions/quote";
import { FinishesScope } from "@/components/services/finitions/scope";
import { ServiceReveal } from "@/components/services/reveal";
import { serviceMetadata } from "@/lib/service-metadata";
import { serviceHref } from "@/lib/services";
import "@/components/services/finitions/finitions.css";

export const metadata = serviceMetadata(
  heroTitle,
  "Travaux de finition à l’intérieur et en façade. Décrivez les surfaces, le support et le rendu souhaité pour demander un devis à INFOR TRAV.",
  serviceHref("finitions"),
  heroPhoto,
);

export default function FinishesPage() {
  return (
    <ServiceReveal>
      <div className="finishes-page">
        <FinishesHero />
        <FinishesScope />
        <FinishesFieldwork />
        <FinishesFilm />
        <FinishesCoordination />
        <FinishesPreparation />
        <FinishesQuote />
      </div>
    </ServiceReveal>
  );
}
