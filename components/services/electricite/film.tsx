import { SectionReveal } from "@/components/services/section-reveal";
import { HeroVideo } from "@/components/home/hero-video";

export function ElectricityFilm() {
  return (
    <section className="electricity-film dark-section" aria-labelledby="electricity-film-title">
      <div className="shell electricity-film-inner">
        <SectionReveal className="electricity-film-copy" direction="left">
          <h2 id="electricity-film-title" className="max-w-[16ch]">Les installations électriques</h2>
          <p id="electricity-film-description">
            Armoire de distribution, commandes de tableau et raccordements en cuivre.
          </p>
        </SectionReveal>
        <SectionReveal className="electricity-film-media" direction="right" kind="media">
          <HeroVideo
            src="/medias/electricite-chantier.mp4"
            poster="/medias/electricite-chantier.webp"
            label="Film muet d’installations électriques"
            description="Montage muet montrant une armoire électrique, des commandes de tableau et des barres de cuivre."
            useCloudinary={false}
          />
        </SectionReveal>
      </div>
    </section>
  );
}
