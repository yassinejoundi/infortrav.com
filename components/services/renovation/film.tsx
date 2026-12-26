import { SectionReveal } from "@/components/services/section-reveal";

const filmUrl = "/medias/renovation-chantier.mp4";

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
            <video
              width={960}
              height={720}
              src={filmUrl}
              poster="/medias/renovation-chantier.webp"
              preload="none"
              controls
              playsInline
              aria-labelledby="renovation-film-title"
              aria-describedby="renovation-film-description"
            >
              <a href={filmUrl}>Télécharger le film de rénovation</a>
            </video>
            <figcaption>Images de travaux de rénovation en cours.</figcaption>
          </figure>
        </SectionReveal>
      </div>
    </section>
  );
}
