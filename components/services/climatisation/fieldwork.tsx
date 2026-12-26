import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { routes } from "@/lib/site";
import { coolingWork, photos } from "@/lib/work";
import styles from "./fieldwork.module.css";

export function CoolingFieldwork() {
  return (
    <section className="bg-(--surface) py-(--section-space)" aria-labelledby="cooling-fieldwork-title">
      <div className="shell grid gap-(--portfolio-gap)">
        <h2 id="cooling-fieldwork-title">Du plafond à la toiture</h2>
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-8">
          <figure>
            <ProjectPhoto photo={photos.coolingInterior} className={styles.cassette} sizes="(min-width: 85rem) 728px, (min-width: 48rem) 54vw, 100vw" />
            <figcaption>{photos.coolingInterior.caption}</figcaption>
          </figure>
          <div className="ms-6 grid gap-2 md:ms-0 md:mt-16">
            <figure className={styles.roof}>
              <ProjectPhoto photo={coolingWork.photo} sizes="(min-width: 85rem) 520px, (min-width: 48rem) 39vw, 94vw" />
              <figcaption>{coolingWork.photo.caption}</figcaption>
            </figure>
            <Link className="text-action" href={`${routes.work}#${coolingWork.id}`}>
              Voir les unités en toiture <ArrowUpRightIcon size={18} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
