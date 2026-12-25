import { technicalServices } from "@/lib/services";
import { photos } from "@/lib/work";
import { TradeSection } from "./trade-section";

export function Electricity() {
  return (
    <TradeSection
      service={technicalServices[0]}
      summary="Repérez les prises, les éclairages et les appareils à alimenter avant de fixer l’aménagement des pièces."
      action="Préparer votre installation électrique"
      photo={photos.cabinet}
      sizes="(min-width: 85rem) 610px, (min-width: 48rem) 46vw, 100vw"
    />
  );
}
