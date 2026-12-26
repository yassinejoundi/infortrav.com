import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { routes } from "@/lib/site";
import { SectionReveal } from "@/components/services/section-reveal";

export function ServicesFilm() {
  return (
    <section className="services-film" aria-labelledby="services-film-title">
      <div className="shell services-film-inner">
        <SectionReveal direction="left" className="services-film-copy">
          <h2 id="services-film-title">Sur le chantier</h2>
          <p id="services-film-description">
            Ce montage muet montre le ferraillage des fondations, la préparation d’une surface, un plafond en finition, une armoire électrique et un groupe de climatisation.
          </p>
          <Link className="text-action" href={routes.work}>
            Voir les réalisations <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </SectionReveal>
        <SectionReveal direction="right" kind="media">
          <video
            className="services-film-video"
            width={960}
            height={720}
            poster="/medias/services-chantier.webp"
            src="/medias/services-chantier.mp4"
            preload="none"
            controls
            playsInline
            aria-labelledby="services-film-title"
            aria-describedby="services-film-description"
          >
            <a href="/medias/services-chantier.mp4">Télécharger le film du chantier</a>
          </video>
        </SectionReveal>
      </div>
    </section>
  );
}
