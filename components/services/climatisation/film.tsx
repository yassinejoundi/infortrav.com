const filmUrl = "/medias/climatisation-chantier.mp4";

export function CoolingFilm() {
  return (
    <section className="dark-section bg-ink py-(--section-space) text-canvas [--focus:var(--accent)]" aria-labelledby="cooling-film-title">
      <div className="shell grid items-center gap-(--portfolio-gap) md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]" data-service-reveal>
        <div className="grid gap-4">
          <h2 id="cooling-film-title" className="max-w-[15ch]">La climatisation en images</h2>
          <p id="cooling-film-description">Film muet. Une unité au plafond, un raccord vu de près, puis un ventilateur sur son support.</p>
        </div>
        <video
          className="block h-auto w-full rounded-(--radius-image)"
          width={960}
          height={720}
          src={filmUrl}
          poster="/medias/climatisation-chantier.webp"
          preload="none"
          controls
          playsInline
          aria-labelledby="cooling-film-title"
          aria-describedby="cooling-film-description"
        >
          <a href={filmUrl}>Télécharger le film de climatisation</a>
        </video>
      </div>
    </section>
  );
}
