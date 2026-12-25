import { technicalServices } from "@/lib/services";
import { PortfolioClose } from "../portfolio-close";

export function CoolingQuote() {
  return (
    <PortfolioClose service={technicalServices[1].id} title="Parlons de votre climatisation">
      Indiquez la ville du chantier et les pièces que vous souhaitez équiper.
    </PortfolioClose>
  );
}
