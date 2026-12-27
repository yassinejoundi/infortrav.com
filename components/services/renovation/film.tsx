import { HeroVideo } from "@/components/home/hero-video";
import { SectionReveal } from "@/components/services/section-reveal";

export function RenovationFilm() {
  return (
    <section className="renovation-film dark-section" aria-labelledby="renovation-film-title">
      <div className="shell renovation-film-inner">
        <SectionReveal className="renovation-film-copy" direction="left">
          <p className="trade-label">Sur le chantier</p>
          <h2 id="renovation-film-title">Le soin commence sur le support.</h2>
          <p id="renovation-film-description">
            Un aperçu des surfaces en cours de préparation, avant leur finition.
          </p>
        </SectionReveal>
        <SectionReveal className="renovation-film-media" direction="right" kind="media">
          <figure>
            <div className="renovation-film-player">
              <HeroVideo
                src="/medias/renovation-chantier.mp4"
                poster="/medias/renovation-chantier.webp"
                label="Film muet de rénovation"
                description="Aperçu de surfaces et d’équipements pendant leur préparation."
                useCloudinary={false}
              />
            </div>
            <figcaption>Surfaces en préparation et plafond en cours de pose.</figcaption>
          </figure>
        </SectionReveal>
      </div>
    </section>
  );
}
