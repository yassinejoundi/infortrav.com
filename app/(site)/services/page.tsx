import { CatalogueConstruction } from "@/components/services/catalogue-construction";
import { CatalogueCooling } from "@/components/services/catalogue-cooling";
import { CatalogueCoordination } from "@/components/services/catalogue-coordination";
import { CatalogueElectricity } from "@/components/services/catalogue-electricity";
import { CatalogueFinishes } from "@/components/services/catalogue-finishes";
import { CatalogueHero } from "@/components/services/catalogue-hero";
import { CatalogueQuote } from "@/components/services/catalogue-quote";
import { CatalogueRenovation } from "@/components/services/catalogue-renovation";
import { ServiceReveal } from "@/components/services/reveal";
import { serviceMetadata } from "@/lib/service-metadata";
import { routes } from "@/lib/site";
import { photos } from "@/lib/work";

export const metadata = serviceMetadata(
  "Services de construction et d’installation",
  "Découvrez les cinq métiers d’INFOR TRAV : construction, rénovation, travaux de finition, électricité et climatisation. Trouvez le service adapté à votre projet.",
  routes.services,
  photos.hero,
);

export default function ServicesPage() {
  return (
    <ServiceReveal>
      <CatalogueHero />
      <CatalogueConstruction />
      <CatalogueRenovation />
      <CatalogueFinishes />
      <div className="shell catalogue-technical">
        <CatalogueElectricity />
        <CatalogueCooling />
      </div>
      <CatalogueCoordination />
      <CatalogueQuote />
    </ServiceReveal>
  );
}
