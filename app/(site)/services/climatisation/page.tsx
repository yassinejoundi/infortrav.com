import { CoolingHero, heroPhoto, heroTitle } from "@/components/services/climatisation/hero";
import { CoolingQuote } from "@/components/services/climatisation/quote";
import { CoolingScope } from "@/components/services/climatisation/scope";
import { ServiceReveal } from "@/components/services/reveal";
import { serviceMetadata } from "@/lib/service-metadata";
import { serviceHref } from "@/lib/services";

export const metadata = serviceMetadata(
  heroTitle,
  "Installation de climatisation pour logements et locaux professionnels. Décrivez les pièces à équiper pour demander un devis à INFOR TRAV.",
  serviceHref("climatisation"),
  heroPhoto,
);

export default function CoolingPage() {
  return (
    <ServiceReveal>
      <CoolingHero />
      <CoolingScope />
      <CoolingQuote />
    </ServiceReveal>
  );
}
