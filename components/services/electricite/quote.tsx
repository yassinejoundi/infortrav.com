import { technicalServices } from "@/lib/services";
import { PortfolioClose } from "../portfolio-close";

export function ElectricityQuote() {
  return (
    <PortfolioClose service={technicalServices[0].id} title="Demandez un devis d’électricité">
      Indiquez la ville, les pièces concernées et les points à prévoir. Si vous avez un plan, repérez-y les prises et les éclairages souhaités.
    </PortfolioClose>
  );
}
