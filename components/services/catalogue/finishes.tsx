import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { TradeSection } from "./trade-section";

export function Finishes() {
  return (
    <TradeSection
      service={buildingServices[2]}
      summary="À l’intérieur ou en façade, les finitions partent de l’état du support et du rendu que vous souhaitez obtenir."
      action="Préparer vos finitions"
      photo={photos.facade}
      sizes="(min-width: 85rem) 1280px, 100vw"
    />
  );
}
