import { ElectricityCoordination } from "@/components/services/electricite/coordination";
import { ElectricityFieldwork } from "@/components/services/electricite/fieldwork";
import { ElectricityFilm } from "@/components/services/electricite/film";
import { ElectricityHero, heroPhoto, heroTitle } from "@/components/services/electricite/hero";
import { ElectricityPreparation } from "@/components/services/electricite/preparation";
import { ElectricityQuote } from "@/components/services/electricite/quote";
import { ElectricityScope } from "@/components/services/electricite/scope";
import { serviceMetadata } from "@/lib/service-metadata";
import { serviceHref } from "@/lib/services";
import "@/components/services/electricite/electricite.css";

export const metadata = serviceMetadata(
  heroTitle,
  "INFOR TRAV réalise vos installations électriques en neuf et en rénovation. Découvrez les travaux et demandez un devis pour votre logement ou local professionnel.",
  serviceHref("electricite"),
  heroPhoto,
);

export default function ElectricityPage() {
  return (
    <article className="service-portfolio electricity-page">
      <ElectricityHero />
      <ElectricityScope />
      <ElectricityFieldwork />
      <ElectricityFilm />
      <ElectricityCoordination />
      <ElectricityPreparation />
      <ElectricityQuote />
    </article>
  );
}
