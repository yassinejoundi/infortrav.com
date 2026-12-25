const filmUrl = "/medias/renovation-chantier.mp4";

export function RenovationFilm() {
  return (
    <section className="renovation-film dark-section" aria-labelledby="renovation-film-title">
      <div className="shell">
        <header className="renovation-film-header" data-service-reveal>
          <h2 id="renovation-film-title">Le travail des surfaces</h2>
          <p id="renovation-film-description">
            Le film muet montre la préparation d’une surface sous un escalier, des joints apparents et un plafond à dalles.
          </p>
        </header>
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
      </div>
    </section>
  );
}
