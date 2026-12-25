import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { CatalogueTrade } from "./catalogue-trade";

export function CatalogueConstruction() {
  return (
    <CatalogueTrade
      service={buildingServices[0]}
      summary="Vous avez un terrain ou un projet neuf ? Précisez le type de bâtiment, sa surface et les travaux à engager."
      label="Découvrir la construction neuve"
      photo={photos.foundations}
      sizes="(min-width: 85rem) 810px, (min-width: 56rem) 62vw, 100vw"
    />
  );
}
