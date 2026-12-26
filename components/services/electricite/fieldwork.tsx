import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { SectionReveal } from "@/components/services/section-reveal";
import { ProjectPhoto } from "@/components/site/project-photo";
import { routes } from "@/lib/site";
import { cabinetWork, photos } from "@/lib/work";
import styles from "./fieldwork.module.css";

export function ElectricityFieldwork() {
  return (
    <section className="bg-(--surface) py-(--section-space)" aria-labelledby="electricity-fieldwork-title">
      <div className="shell grid gap-(--portfolio-gap)">
        <SectionReveal direction="left" className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 id="electricity-fieldwork-title">Dans une armoire électrique</h2>
          <Link className="text-action" href={`${routes.work}#${cabinetWork.id}`}>
            Voir la réalisation <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </SectionReveal>
        <SectionReveal direction="right" kind="media" delay={0.08}>
          <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,4fr)] items-start gap-3 md:gap-6">
            <figure>
              <ProjectPhoto photo={photos.cables} className={styles.photo} sizes="(min-width: 85rem) 700px, 53vw" />
              <figcaption>Arrivée des câbles</figcaption>
            </figure>
            <figure className="mt-5 md:mt-12">
              <ProjectPhoto photo={cabinetWork.photo} className={styles.photo} sizes="(min-width: 85rem) 560px, 42vw" />
              <figcaption>Raccordements en cuivre</figcaption>
            </figure>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
