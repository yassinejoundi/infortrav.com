import { SectionReveal } from "@/components/services/section-reveal";
import { HeroVideo } from "@/components/home/hero-video";

const filmUrl = "/medias/construction-chantier.mp4";

export function ConstructionFilm() {
  return (
    <section className="construction-film dark-section" aria-labelledby="construction-film-title">
      <div className="shell construction-film-inner">
        <SectionReveal className="construction-film-copy" direction="left">
          <h2 id="construction-film-title">Le chantier en mouvement</h2>
          <p id="construction-film-description">
            Trois plans muets montrent les armatures des fondations, le travail sur un mur extérieur et une façade vue depuis la cour.
          </p>
        </SectionReveal>
        <SectionReveal className="construction-film-media" direction="right" kind="media">
          <HeroVideo
            src={filmUrl}
            poster="/medias/construction-chantier.webp"
            label="Film muet sur un chantier de construction"
            description="Trois plans muets montrent les fondations, le travail sur un mur extérieur et une façade."
            useCloudinary={false}
          />
        </SectionReveal>
      </div>
    </section>
  );
}
