import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { SectionReveal } from "@/components/services/section-reveal";
import { serviceHref } from "@/lib/services";
import styles from "./coordination.module.css";

const projectStages = [
  {
    title: "En construction neuve",
    detail: "Repérez prises, commandes et éclairages pièce par pièce, selon l’usage prévu.",
  },
  {
    title: "En rénovation",
    detail: "Indiquez les murs et plafonds à reprendre, puis les commandes et accès au tableau à conserver.",
  },
];

export function ElectricityCoordination() {
  return (
    <section className={styles.section} aria-labelledby="electricity-coordination-title">
      <div className={`shell ${styles.inner}`}>
        <SectionReveal className={styles.copy} direction="left">
          <h2 id="electricity-coordination-title">Anticiper l’électricité avant les finitions.</h2>
          <p>Prises, commandes et éclairages se prévoient avant la fermeture des murs et des plafonds.</p>
          <Link className="text-action" href={serviceHref("finitions")}>
            Voir les travaux de finition <ArrowUpRightIcon size={18} aria-hidden />
          </Link>
        </SectionReveal>
        <dl className={styles.list}>
          {projectStages.map(({ title, detail }, index) => (
            <SectionReveal className={styles.item} direction="right" delay={index * 0.08} key={title}>
              <dt>{title}</dt>
              <dd>{detail}</dd>
            </SectionReveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
