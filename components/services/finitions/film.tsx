import { HeroVideo } from "@/components/home/hero-video";
import { SectionReveal } from "@/components/services/section-reveal";

export function FinishesFilm() {
  return (
    <section className="finishes-film dark-section" aria-labelledby="finishes-film-title">
      <div className="shell finishes-film-inner">
        <SectionReveal className="finishes-film-copy" direction="left">
          <h2 id="finishes-film-title">Voir les finitions en chantier</h2>
          <p id="finishes-film-description">
            Des finitions en cours, complétées par un plan stock de ponçage sans visage visible.
          </p>
        </SectionReveal>
        <SectionReveal className="finishes-film-media" direction="right" kind="media">
          <figure>
            <div className="finishes-film-player">
              <HeroVideo
                src="/medias/finitions-chantier.mp4"
                poster="/medias/finitions-chantier.webp"
                label="Film muet de finition avec une séquence stock de ponçage"
                description="Montage muet de travaux de finition et d’un plan stock montrant un mur poncé avec une ponceuse. Le plan stock ne représente pas un chantier INFOR TRAV."
                useCloudinary={false}
              />
            </div>
            <figcaption>Le plan de ponçage est une illustration stock.</figcaption>
          </figure>
        </SectionReveal>
      </div>
    </section>
  );
}
