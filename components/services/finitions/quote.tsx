import { buildingServices } from "@/lib/services";
import { PortfolioClose } from "../portfolio-close";

export function FinishesQuote() {
  return (
    <PortfolioClose service={buildingServices[2].id} title="Demandez un devis de finition">
      Indiquez la ville, les surfaces à finir et leur état. Si vous connaissez leurs dimensions, ajoutez-les à votre demande.
    </PortfolioClose>
  );
}
