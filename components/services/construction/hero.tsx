import { photos } from "@/lib/work";
import { FeaturedServiceHero } from "../featured-service-hero";
import { SectionReveal } from "@/components/services/section-reveal";

export const heroTitle = "Construction neuve";
export const heroPhoto = photos.building;
const heroIllustration = {
  src: "/medias/construction-hero-generated.webp",
  alt: "Illustration d’un chantier de construction avec fondations en béton et armatures métalliques",
};

export function ConstructionHero() {
  return (
    <SectionReveal direction="left" kind="media" className="construction-hero-reveal">
      <FeaturedServiceHero
        id="detail-title"
        tradeLabel="Construction"
        service="construction"
        title={heroTitle}
        summary="Vous préparez un logement ou un local professionnel ? Décrivez le bâtiment, le terrain et l’avancement du projet."
        photo={heroIllustration}
        sectionLink={{ href: "#intervention", label: "Préparer la construction" }}
        localImage
      />
    </SectionReveal>
  );
}
