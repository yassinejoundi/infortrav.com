const filmUrl = "/medias/finitions-chantier.mp4";

export function FinishesFilm() {
  return (
    <section className="finishes-film dark-section" aria-labelledby="finishes-film-title">
      <div className="shell finishes-film-inner" data-service-reveal>
        <div className="finishes-film-copy">
          <h2 id="finishes-film-title">Les finitions en images</h2>
          <p id="finishes-film-description">
            Film muet. Une couverture de terrasse, un mur en cours de finition, puis un plafond en dalles.
          </p>
        </div>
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
      </div>
    </section>
  );
}
