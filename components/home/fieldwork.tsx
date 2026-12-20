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
        <div className="section-heading">
          <h2 id="foundation-title">Sur le chantier</h2>
          <Link className="text-action" href={routes.building + "#construction"}>
            Découvrir la construction <ArrowUpRightIcon size={17} aria-hidden="true" />
          </Link>
        </div>
        <figure>
          <ProjectPhoto
            photo={photos.foundations}
            className="foundation-image"
            sizes="(min-width: 85rem) 1280px, (min-width: 48rem) calc(100vw - 5rem), calc(100vw - 2rem)"
          />
          <figcaption>{photos.foundations.caption}</figcaption>
        </figure>
      </section>

      <div className="fieldwork-pair">
        <section aria-labelledby="finish-title">
          <ProjectPhoto photo={photos.finish} className="finish-image" sizes={halfWidth} />
          <div className="detail-copy">
            <h2 id="finish-title">Les finitions de près</h2>
            <p>Sur cette terrasse, le store est fixé sous l’avancée du bâtiment.</p>
            <Link className="text-action" href={routes.building + "#finitions"}>
              Voir les travaux de finition <ArrowUpRightIcon size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section aria-labelledby="installation-title">
          <ProjectPhoto photo={photos.indoor} className="installation-image" sizes={halfWidth} />
          <div className="detail-copy">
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
