import { CoolingFieldwork } from "@/components/services/climatisation/fieldwork";
import { CoolingFilm } from "@/components/services/climatisation/film";
import { CoolingHero, heroPhoto, heroTitle } from "@/components/services/climatisation/hero";
import { CoolingPlacement } from "@/components/services/climatisation/placement";
import { CoolingPreparation } from "@/components/services/climatisation/preparation";
import { CoolingQuote } from "@/components/services/climatisation/quote";
import { CoolingScope } from "@/components/services/climatisation/scope";
import { ServiceReveal } from "@/components/services/reveal";
import { serviceMetadata } from "@/lib/service-metadata";
import { serviceHref } from "@/lib/services";

export const metadata = serviceMetadata(
  heroTitle,
  "INFOR TRAV installe la climatisation en neuf et en rénovation. Découvrez les installations et demandez un devis pour votre logement ou local professionnel.",
  serviceHref("climatisation"),
  heroPhoto,
);

export default function CoolingPage() {
  return (
    <ServiceReveal>
      <CoolingHero />
      <CoolingScope />
      <CoolingFieldwork />
      <CoolingFilm />
      <CoolingPlacement />
      <CoolingPreparation />
      <CoolingQuote />
    </ServiceReveal>
  );
}
