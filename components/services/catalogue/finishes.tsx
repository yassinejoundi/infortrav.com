import { QuoteLink } from "@/components/site/quote-link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { SectionReveal } from "@/components/services/section-reveal";
import styles from "./finishes.module.css";

const finishPhotos = [
  {
    src: "/medias/finitions-facade-bento.webp",
    alt: "Panneaux rouges et gris sur une façade, avec une zone encore en cours de pose",
    caption: "Panneaux de façade en cours de pose",
    local: true,
    featured: true,
  },
  {
    src: "/medias/finitions-terrasse-bento.webp",
    alt: "Store clair déployé au-dessus d’une terrasse et de ses baies vitrées",
    caption: "Store déployé au-dessus d’une terrasse",
    local: true,
    featured: false,
  },
  {
    src: "/medias/finitions-couverture-bento.webp",
    alt: "Profilés parallèles sur une couverture blanche, vus de près",
    caption: "Couverture blanche à profilés",
    local: true,
    featured: false,
  },
] as const;

export function Finishes() {
  return (
    <section className={`dark-section ${styles.section}`} id="finitions" aria-labelledby="finitions-title" tabIndex={-1}>
      <div className={`shell ${styles.inner}`}>
        <SectionReveal direction="left" className={styles.copy}>
          <p className="trade-label">Travaux de finition</p>
          <h2 id="finitions-title">Des finitions adaptées aux surfaces</h2>
          <p>À l’intérieur comme en façade, les finitions dépendent de l’état du support et du rendu souhaité.</p>
          <QuoteLink service="finitions" />
        </SectionReveal>
        <SectionReveal direction="right" kind="media" delay={0.08} className={styles.gallery}>
          {finishPhotos.map((photo) => (
            <figure className={photo.featured ? styles.featured : styles.detail} key={photo.src}>
              <ProjectPhoto
                photo={photo}
                className={styles.photo}
                sizes="(min-width: 72rem) 44vw, (min-width: 48rem) 90vw, 100vw"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
