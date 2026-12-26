import { SectionReveal } from "@/components/services/section-reveal";
import { technicalServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { FeaturedServiceHero } from "../featured-service-hero";
import "./electricite.css";

const service = technicalServices[0];
const heroIllustration = {
  src: "/medias/electricite-hero-generated.webp",
  alt: "Illustration d’une armoire électrique ouverte avec des câbles et des barres de cuivre",
};

export const heroTitle = "Installations électriques";
export const heroPhoto = photos.cabinet;

export function ElectricityHero() {
  return (
    <SectionReveal direction="left" kind="media" className="electricity-hero-reveal">
      <FeaturedServiceHero
        id="electricite-title"
        tradeLabel="Électricité"
        title={heroTitle}
        service={service.id}
        summary="INFOR TRAV réalise vos travaux d’électricité, des prises aux éclairages, en neuf comme en rénovation."
        photo={heroIllustration}
        sectionLink={{ href: "#intervention", label: "Préparer le projet" }}
        localImage
      />
    </SectionReveal>
  );
}
