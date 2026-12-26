import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { serviceHref } from "@/lib/services";
import styles from "./placement.module.css";

export function CoolingPlacement() {
  return (
    <section className={styles.section} aria-labelledby="cooling-placement-title">
      <div className={`shell ${styles.inner}`}>
        <div className={styles.intro}>
          <p className="trade-label">Implantation</p>
          <h2 id="cooling-placement-title">Anticiper les emplacements</h2>
          <p>Repérez les zones possibles à l’intérieur et à l’extérieur, puis signalez les contraintes d’accès.</p>
          <Link className="text-action" href={serviceHref("electricite")}>
            Voir les travaux d’électricité <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </div>
        <div className={styles.places}>
          <article className={styles.place}>
            <h3>À l’intérieur</h3>
            <p>Notez les pièces à équiper, les murs ou plafonds disponibles et les équipements déjà en place.</p>
          </article>
          <article className={styles.place}>
            <h3>À l’extérieur</h3>
            <p>Repérez une terrasse, une cour ou une toiture possible et les accès vers cet emplacement.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
