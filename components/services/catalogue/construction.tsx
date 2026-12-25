import { buildingServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { TradeSection } from "./trade-section";

export function Construction() {
  return (
    <TradeSection
      service={buildingServices[0]}
      summary="Vous préparez une construction neuve ? Décrivez le bâtiment prévu, sa surface et les étapes du chantier à confier à INFOR TRAV."
      action="Construction neuve"
      photo={photos.foundations}
      sizes="(min-width: 85rem) 700px, (min-width: 56rem) 57vw, 100vw"
    />
  );
}
