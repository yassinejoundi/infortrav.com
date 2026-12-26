import { technicalServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { TradeSection } from "./trade-section";

export function Cooling() {
  return (
    <TradeSection
      service={technicalServices[1]}
      summary="Pour chaque pièce à climatiser, indiquez sa surface, son exposition et les équipements déjà en place."
      action="Climatiser vos espaces"
      photo={photos.coolingRoof}
      sizes="(min-width: 85rem) 610px, (min-width: 48rem) 46vw, 100vw"
    />
  );
}
