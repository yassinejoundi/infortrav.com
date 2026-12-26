import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { SectionReveal } from "@/components/services/section-reveal";
import { FeaturedServiceHero } from "../featured-service-hero";

const service = buildingServices[1];
const heroIllustration = {
  src: "/medias/renovation-hero-generated.webp",
  alt: "Illustration d’un artisan préparant un mur sous un escalier pendant une rénovation",
};

export const heroTitle = service.name;
export const heroPhoto = photos.staircase;

export function RenovationHero() {
  return (
    <SectionReveal direction="left" kind="media" className="renovation-hero-reveal">
      <FeaturedServiceHero
        id="detail-title"
        tradeLabel="Rénovation"
        service={service.id}
        title={heroTitle}
        summary="Décrivez les pièces, les surfaces et les changements envisagés pour votre logement ou votre local."
        photo={heroIllustration}
        sectionLink={{ href: "#intervention", label: "Définir le projet" }}
        localImage
      />
    </SectionReveal>
  );
}
