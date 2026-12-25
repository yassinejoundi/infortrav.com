import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { DetailHero } from "../detail-hero";

const service = buildingServices[1];

export const heroTitle = service.name;
export const heroPhoto = photos.staircase;

export function RenovationHero() {
  return (
    <DetailHero
      service={service.id}
      title={heroTitle}
      summary="Vous souhaitez rénover un logement ou réaménager un local ? Décrivez les espaces à modifier et ce que vous voulez conserver."
      photo={heroPhoto}
      caption={heroPhoto.caption}
    />
  );
}
