import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { CatalogueTrade } from "./catalogue-trade";

export function CatalogueRenovation() {
  return (
    <CatalogueTrade
      service={buildingServices[1]}
      summary="Réaménagez un bâtiment existant en précisant ce que vous souhaitez conserver et les espaces à reprendre."
      label="Découvrir la rénovation"
      photo={photos.staircase}
      sizes="(min-width: 85rem) 555px, (min-width: 56rem) 44vw, 100vw"
    />
  );
}
