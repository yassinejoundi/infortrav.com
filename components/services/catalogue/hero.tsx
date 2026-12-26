import { SectionReveal } from "@/components/services/section-reveal";
import { FeaturedServiceHero } from "../featured-service-hero";

export function ServicesHero() {
  return (
    <SectionReveal direction="left" kind="media">
      <FeaturedServiceHero
        id="services-title"
        tradeLabel="Les cinq métiers d’INFOR TRAV"
        localImage
        title="Travaux du bâtiment"
        summary="Construction, rénovation, finitions, électricité et climatisation pour votre logement ou votre local professionnel."
        photo={{
          src: "/medias/services-hero-generated.webp",
          alt: "Illustration photoréaliste d’un chantier de construction avec fondations en béton et armatures métalliques",
        }}
        sectionLink={{ href: "#metiers", label: "Explorer les métiers" }}
      />
    </SectionReveal>
  );
}
