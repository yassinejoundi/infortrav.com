import { technicalServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { DetailHero } from "../detail-hero";

const service = technicalServices[1];

export const heroTitle = service.name;
export const heroPhoto = photos.outdoor;

export function CoolingHero() {
  return (
    <DetailHero
      service={service.id}
      title={heroTitle}
      summary="Vous souhaitez climatiser un logement ou des locaux professionnels ? Décrivez les espaces à équiper et leur usage."
      photo={heroPhoto}
      caption={heroPhoto.caption}
    />
  );
}
