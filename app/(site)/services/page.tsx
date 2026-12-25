import { Construction } from "@/components/services/catalogue/construction";
import { Coordination } from "@/components/services/catalogue/coordination";
import { Cooling } from "@/components/services/catalogue/cooling";
import { Electricity } from "@/components/services/catalogue/electricity";
import { ServicesFilm } from "@/components/services/catalogue/film";
import { Finishes } from "@/components/services/catalogue/finishes";
import { ServicesHero } from "@/components/services/catalogue/hero";
import { ServicesQuote } from "@/components/services/catalogue/quote";
import { QuotePreparation } from "@/components/services/catalogue/quote-preparation";
import { Renovation } from "@/components/services/catalogue/renovation";
import { TradeIndex } from "@/components/services/catalogue/trade-index";
import { ServiceReveal } from "@/components/services/reveal";
import { serviceMetadata } from "@/lib/service-metadata";
import { routes } from "@/lib/site";
import { photos } from "@/lib/work";
import "@/components/services/catalogue/catalogue.css";

export const metadata = serviceMetadata(
  "Services de construction et d’installation",
  "Découvrez les cinq métiers d’INFOR TRAV : construction, rénovation, travaux de finition, électricité et climatisation. Trouvez le service adapté à votre projet.",
  routes.services,
  photos.hero,
);

export default function ServicesPage() {
  return (
    <ServiceReveal>
      <ServicesHero />
      <TradeIndex />
      <div className="shell services-building">
        <Construction />
        <Renovation />
      </div>
      <Finishes />
      <div className="shell services-installations">
        <Electricity />
        <Cooling />
      </div>
      <ServicesFilm />
      <Coordination />
      <QuotePreparation />
      <ServicesQuote />
    </ServiceReveal>
  );
}
