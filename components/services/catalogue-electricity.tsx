import { technicalServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { CatalogueTrade } from "./catalogue-trade";

export function CatalogueElectricity() {
  return (
    <CatalogueTrade
      service={technicalServices[0]}
      summary="Prévoyez les prises, les points lumineux et les appareils à alimenter dans chaque pièce."
      label="Découvrir les travaux d’électricité"
      photo={photos.cabinet}
      sizes="(min-width: 85rem) 610px, (min-width: 48rem) 46vw, 100vw"
    />
  );
}
