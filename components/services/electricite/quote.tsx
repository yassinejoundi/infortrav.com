import { technicalServices } from "@/lib/services";
import { PortfolioClose } from "../portfolio-close";

export function ElectricityQuote() {
  return (
    <PortfolioClose service={technicalServices[0].id} title="Parlons de votre installation">
      Indiquez la ville du chantier et les travaux électriques que vous souhaitez réaliser.
    </PortfolioClose>
  );
}
