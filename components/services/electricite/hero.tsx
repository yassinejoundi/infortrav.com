import { technicalServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { DetailHero } from "../detail-hero";

const service = technicalServices[0];

export const heroTitle = service.name;
export const heroPhoto = photos.cabinet;

export function ElectricityHero() {
  return (
    <DetailHero
      service={service.id}
      title={heroTitle}
      summary="Prévoyez l’installation électrique de votre logement ou de votre local professionnel, des prises aux points lumineux."
      photo={heroPhoto}
      caption={heroPhoto.caption}
    />
  );
}
