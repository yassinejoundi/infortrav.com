import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { SectionReveal } from "@/components/services/section-reveal";
import { FeaturedServiceHero } from "../featured-service-hero";

const service = buildingServices[2];
const heroIllustration = {
  src: "/medias/finitions-hero-generated.webp",
  alt: "Illustration d’un artisan appliquant une finition sur un mur sous une couverture de terrasse",
};

export const heroTitle = service.name;
export const heroPhoto = photos.corner;

export function FinishesHero() {
  return (
    <SectionReveal direction="left" kind="media" className="finishes-hero-reveal">
      <FeaturedServiceHero
        id="detail-title"
        tradeLabel="Travaux de finition"
        service={service.id}
        title={heroTitle}
        summary="Décrivez les murs, plafonds ou façades à finir, ainsi que le rendu souhaité."
        photo={heroIllustration}
        sectionLink={{ href: "#intervention", label: "Définir le périmètre" }}
        localImage
      />
    </SectionReveal>
  );
}
