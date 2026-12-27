import { HeroVideo } from "@/components/home/hero-video";

export function CoolingFilm() {
  return (
    <section className="cooling-film dark-section" aria-labelledby="cooling-film-title">
      <div className="shell cooling-film-inner">
        <div className="cooling-film-copy">
          <h2 id="cooling-film-title">La climatisation en images</h2>
          <p>
            Une unité intérieure, un ventilateur sur son support, puis une unité extérieure en fonctionnement.
          </p>
        </div>
        <figure className="cooling-film-media">
          <div className="cooling-film-player">
            <HeroVideo
              src="/medias/climatisation-chantier.mp4"
              poster="/medias/climatisation-chantier.webp"
              label="Film muet de climatisation"
              description="Une unité intérieure, un ventilateur installé et un ventilateur extérieur en marche."
              useCloudinary={false}
            />
          </div>
          <figcaption>L’unité extérieure est montrée à titre illustratif.</figcaption>
        </figure>
      </div>
    </section>
  );
}
