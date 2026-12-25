import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { FeaturedServiceHero } from "../featured-service-hero";

const service = buildingServices[1];

export const heroTitle = service.name;
export const heroPhoto = photos.staircase;

export function RenovationHero() {
  return (
    <FeaturedServiceHero
      id="detail-title"
      service={service.id}
      title={heroTitle}
      summary="Rénovez votre logement ou réaménagez votre local professionnel avec INFOR TRAV."
      photo={heroPhoto}
      sectionLink={{ href: "#intervention", label: "Préparer la rénovation" }}
    />
  );
}
