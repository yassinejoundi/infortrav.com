import "@/components/services/climatisation/climatisation.css";
import { CoolingFieldwork } from "@/components/services/climatisation/fieldwork";
import { CoolingFilm } from "@/components/services/climatisation/film";
import { CoolingHero, heroPhoto, heroTitle } from "@/components/services/climatisation/hero";
import { CoolingPlacement } from "@/components/services/climatisation/placement";
import { CoolingPreparation } from "@/components/services/climatisation/preparation";
import { CoolingQuote } from "@/components/services/climatisation/quote";
import { CoolingScope } from "@/components/services/climatisation/scope";
import { SectionReveal } from "@/components/services/section-reveal";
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
    <article className="service-portfolio">
      <SectionReveal direction="left" kind="media"><CoolingHero /></SectionReveal>
      <SectionReveal direction="right"><CoolingScope /></SectionReveal>
      <SectionReveal direction="left" kind="media"><CoolingFieldwork /></SectionReveal>
      <SectionReveal direction="right" kind="media"><CoolingFilm /></SectionReveal>
      <SectionReveal direction="left"><CoolingPlacement /></SectionReveal>
      <SectionReveal direction="right"><CoolingPreparation /></SectionReveal>
      <SectionReveal direction="left" kind="media"><CoolingQuote /></SectionReveal>
    </article>
  );
}
