import { technicalServices } from "@/lib/services";
import { PortfolioClose } from "../portfolio-close";

export function CoolingQuote() {
  return (
    <PortfolioClose service={technicalServices[1].id} title="Demandez un devis de climatisation">
      Indiquez la ville, le nombre de pièces, leur surface et leur exposition. Mentionnez les équipements déjà en place.
    </PortfolioClose>
  );
}
