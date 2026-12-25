import { photos } from "@/lib/work";
import { FeaturedServiceHero } from "../featured-service-hero";

export function ServicesHero() {
  return (
    <FeaturedServiceHero
      id="services-title"
      title="Travaux du bâtiment"
      summary="Construction, rénovation, finitions, électricité et climatisation pour votre logement ou votre local professionnel."
      photo={photos.hero}
      sectionLink={{ href: "#metiers", label: "Explorer les métiers" }}
    />
  );
}
