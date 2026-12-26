import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { routes } from "@/lib/site";
import { SectionReveal } from "@/components/services/section-reveal";
import { HeroVideo } from "@/components/home/hero-video";

export function ServicesFilm() {
  return (
    <section className="services-film" aria-labelledby="services-film-title">
      <div className="shell services-film-inner">
        <SectionReveal direction="left" className="services-film-copy">
          <h2 id="services-film-title">Sur le chantier</h2>
          <p id="services-film-description">
            Ce montage muet associe des séquences de chantier à deux plans d’illustration pour les équipements électriques et de climatisation.
          </p>
          <Link className="text-action" href={routes.work}>
            Voir les réalisations <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </SectionReveal>
        <SectionReveal className="services-film-player" direction="right" kind="media">
          <HeroVideo
            src="/medias/services-chantier.mp4"
            poster="/medias/services-chantier.webp"
            label="Film muet de chantier et d’installations techniques"
            description="Montage muet de séquences de chantier et de plans d’illustration stock. Les plans stock ne présentent pas des réalisations d’INFOR TRAV."
            useCloudinary={false}
          />
        </SectionReveal>
      </div>
    </section>
  );
}
