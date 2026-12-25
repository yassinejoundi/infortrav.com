import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { DetailHero } from "../detail-hero";

const service = buildingServices[2];

export const heroTitle = service.name;
export const heroPhoto = photos.corner;

export function FinishesHero() {
  return (
    <DetailHero
      service={service.id}
      title={heroTitle}
      summary="Sur une façade ou à l’intérieur, précisez les surfaces à finir, leur état et l’aspect que vous souhaitez."
      photo={heroPhoto}
      caption={"Habillage de façade au-dessus des vitrines et à l’angle du bâtiment"}
    />
  );
}
