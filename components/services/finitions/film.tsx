import { SectionReveal } from "@/components/services/section-reveal";

const filmUrl = "/medias/finitions-chantier.mp4";

export function FinishesFilm() {
  return (
    <section className="finishes-film dark-section" aria-labelledby="finishes-film-title">
      <div className="shell finishes-film-inner">
        <SectionReveal className="finishes-film-copy" direction="left">
          <h2 id="finishes-film-title">Voir les finitions en chantier</h2>
          <p id="finishes-film-description">
            Plans muets d’une couverture de terrasse, d’un mur en cours de finition et d’un plafond en dalles.
          </p>
        </SectionReveal>
        <SectionReveal className="finishes-film-media" direction="right" kind="media">
          <figure>
            <video
              width={960}
              height={720}
              src={filmUrl}
              poster="/medias/finitions-chantier.webp"
              preload="none"
              controls
              playsInline
              aria-labelledby="finishes-film-title"
              aria-describedby="finishes-film-description"
            >
              <a href={filmUrl}>Télécharger le film des finitions</a>
            </video>
            <figcaption>Film muet de travaux de finition.</figcaption>
          </figure>
        </SectionReveal>
      </div>
    </section>
  );
}
