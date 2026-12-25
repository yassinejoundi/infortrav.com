import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { FeaturedServiceHero } from "../featured-service-hero";

const service = buildingServices[2];

export const heroTitle = service.name;
export const heroPhoto = photos.corner;

export function FinishesHero() {
  return (
    <FeaturedServiceHero
      id="detail-title"
      service={service.id}
      title={heroTitle}
      summary="Des murs intérieurs à la façade, faites réaliser les finitions de votre bâtiment avec INFOR TRAV."
      photo={heroPhoto}
      sectionLink={{ href: "#intervention", label: "Préparer les finitions" }}
    />
  );
}
