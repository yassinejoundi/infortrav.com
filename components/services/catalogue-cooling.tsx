import { technicalServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { CatalogueTrade } from "./catalogue-trade";

export function CatalogueCooling() {
  return (
    <CatalogueTrade
      service={technicalServices[1]}
      summary="Indiquez les pièces à climatiser, leur surface et les équipements déjà en place."
      label="Découvrir la climatisation"
      photo={photos.outdoor}
      sizes="(min-width: 85rem) 610px, (min-width: 48rem) 46vw, 100vw"
    />
  );
}
