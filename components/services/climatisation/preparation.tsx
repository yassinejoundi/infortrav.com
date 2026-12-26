import styles from "./preparation.module.css";

const details = [
  {
    title: "La ville",
    description: "Indiquez la commune et, si possible, un repère du chantier.",
  },
  {
    title: "Les pièces",
    description: "Notez l’usage et la surface approximative de chaque espace.",
  },
  {
    title: "Les accès",
    description: "Signalez les équipements en place, les accès pour leur installation et une zone possible pour l’unité extérieure.",
  },
];

export function CoolingPreparation() {
  return (
    <section className={styles.section} aria-labelledby="cooling-preparation-title">
      <div className={`shell ${styles.inner}`}>
        <div className={styles.intro}>
          <p className="trade-label">Avant le devis</p>
          <h2 id="cooling-preparation-title">Préparer votre demande</h2>
          <p>Quelques repères suffisent pour décrire le projet, même sans plan détaillé.</p>
        </div>
        <dl className={styles.details}>
          {details.map(({ title, description }) => (
            <div className={styles.row} key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
