import { buildingServices } from "@/lib/services";
import { PortfolioClose } from "../portfolio-close";

export function RenovationQuote() {
  return (
    <PortfolioClose service={buildingServices[1].id} title="Demandez un devis de rénovation">
      Indiquez la ville, les pièces à rénover et les principaux changements souhaités. Une vue d’ensemble et une photo rapprochée peuvent aider à expliquer les travaux.
    </PortfolioClose>
  );
}
