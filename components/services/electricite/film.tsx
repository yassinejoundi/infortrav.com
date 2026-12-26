import { SectionReveal } from "@/components/services/section-reveal";

const filmUrl = "/medias/electricite-chantier.mp4";

export function ElectricityFilm() {
  return (
    <section className="dark-section bg-ink py-(--section-space) text-canvas [--focus:var(--accent)]" aria-labelledby="electricity-film-title">
      <div className="shell grid items-center gap-(--portfolio-gap) md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <SectionReveal direction="left" className="grid gap-4">
          <h2 id="electricity-film-title" className="max-w-[16ch]">Le câblage en chantier</h2>
          <p id="electricity-film-description">
            Film muet. Deux intervenants travaillent devant une armoire ouverte. La caméra se rapproche ensuite des barres de cuivre.
          </p>
        </SectionReveal>
        <SectionReveal direction="right" kind="media" delay={0.08}>
          <video
            className="block h-auto w-full rounded-(--radius-image)"
            width={960}
            height={720}
            src={filmUrl}
            poster="/medias/electricite-chantier.webp"
            preload="none"
            controls
            playsInline
            aria-labelledby="electricity-film-title"
            aria-describedby="electricity-film-description"
          >
            <a href={filmUrl}>Télécharger le film du chantier électrique</a>
          </video>
        </SectionReveal>
      </div>
    </section>
  );
}
