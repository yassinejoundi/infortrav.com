import { buildingServices } from "@/lib/services";
import { PortfolioClose } from "../portfolio-close";

export function ConstructionQuote() {
  return (
    <PortfolioClose service={buildingServices[0].id} title="Demandez un devis de construction">
      Indiquez la ville du chantier, la surface prévue et les travaux à chiffrer. Une estimation de la surface suffit pour décrire le projet.
    </PortfolioClose>
  );
}
