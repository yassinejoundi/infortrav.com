import { ElectricityHero, heroPhoto, heroTitle } from "@/components/services/electricite/hero";
import { ElectricityQuote } from "@/components/services/electricite/quote";
import { ElectricityScope } from "@/components/services/electricite/scope";
import { ServiceReveal } from "@/components/services/reveal";
import { serviceMetadata } from "@/lib/service-metadata";
import { serviceHref } from "@/lib/services";

export const metadata = serviceMetadata(
  heroTitle,
  "Installations électriques pour logements et locaux professionnels. Préparez vos besoins en prises, éclairages et alimentation avant de demander un devis.",
  serviceHref("electricite"),
  heroPhoto,
);

export default function ElectricityPage() {
  return (
    <ServiceReveal>
      <ElectricityHero />
      <ElectricityScope />
      <ElectricityQuote />
    </ServiceReveal>
  );
}
