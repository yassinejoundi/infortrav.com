import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { TradeSection } from "./trade-section";

export function Renovation() {
  return (
    <TradeSection
      service={buildingServices[1]}
      summary="Vous transformez un bâtiment existant ? Identifiez ce qui reste en place, les espaces à reprendre et leur futur usage."
      action="Rénover un bâtiment"
      photo={photos.staircase}
      sizes="(min-width: 85rem) 500px, (min-width: 56rem) 42vw, 100vw"
    />
  );
}
