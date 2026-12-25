import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { CatalogueTrade } from "./catalogue-trade";

export function CatalogueFinishes() {
  return (
    <CatalogueTrade
      service={buildingServices[2]}
      summary="Définissez les surfaces à finir, à l’intérieur ou en façade, et le rendu que vous souhaitez obtenir."
      label="Découvrir les travaux de finition"
      photo={photos.facade}
      sizes="(min-width: 85rem) 1280px, 100vw"
    />
  );
}
