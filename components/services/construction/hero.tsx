import { photos } from "@/lib/work";
import { FeaturedServiceHero } from "../featured-service-hero";

export const heroTitle = "Construction neuve";
export const heroPhoto = photos.building;

export function ConstructionHero() {
  return (
    <FeaturedServiceHero
      id="detail-title"
      service="construction"
      title={heroTitle}
      summary="Construisez votre logement ou votre local professionnel avec INFOR TRAV, des fondations aux murs du bâtiment."
      photo={heroPhoto}
      sectionLink={{ href: "#intervention", label: "Préparer la construction" }}
    />
  );
}
