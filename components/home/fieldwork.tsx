import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { routes } from "@/lib/site";
import { photos } from "@/lib/work";

const halfWidth = "(min-width: 85rem) 625px, (min-width: 48rem) 45vw, calc(100vw - 2rem)";

export function Fieldwork() {
  return (
    <div className="shell fieldwork">
      <section className="foundation-section" aria-labelledby="foundation-title">
        <div className="section-heading" data-reveal>
          <h2 id="foundation-title">Des fondations aux étages</h2>
          <Link className="text-action" href={routes.building + "#construction"}>
            Découvrir la construction <ArrowUpRightIcon size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="structure-views">
          {[photos.foundations, photos.hero].map((photo) => (
            <figure key={photo.src} data-reveal data-reveal-image>
              <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 750px, (min-width: 48rem) 55vw, 100vw" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="finish-study" aria-labelledby="finish-title">
        <div data-reveal data-reveal-image>
          <ProjectPhoto photo={photos.terrace} sizes={halfWidth} />
        </div>
        <div className="section-intro" data-reveal>
          <h2 id="finish-title">À l’ombre du store</h2>
          <p>Sur la terrasse, les bras articulés soutiennent la toile sans poteau devant les baies vitrées.</p>
          <Link className="text-action" href={routes.building + "#finitions"}>
            Voir les travaux de finition <ArrowUpRightIcon size={17} aria-hidden />
          </Link>
        </div>
        <ProjectPhoto photo={photos.finish} sizes="(min-width: 48rem) 30vw, 100vw" />
      </section>

      <div className="fieldwork-pair">
        <section aria-labelledby="installation-title">
          <div data-reveal data-reveal-image><ProjectPhoto photo={photos.indoor} sizes={halfWidth} /></div>
          <div className="detail-copy" data-reveal>
            <h2 id="installation-title">Les installations techniques</h2>
            <p>Cette unité de climatisation est posée au plafond, avec ses raccords apparents.</p>
            <Link className="text-action" href={routes.technical}>
              Voir électricité et climatisation <ArrowUpRightIcon size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
