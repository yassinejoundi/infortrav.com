import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { DetailHero } from "../detail-hero";

const service = buildingServices[0];

export const heroTitle = "Construction neuve";
export const heroPhoto = photos.building;

export function ConstructionHero() {
  return (
    <DetailHero
      service={service.id}
      title={heroTitle}
      summary="Pour un logement ou un local professionnel, décrivez le bâtiment à construire et les travaux à engager."
      photo={heroPhoto}
      caption={heroPhoto.caption}
    />
  );
}
