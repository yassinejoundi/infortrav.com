import styles from "./scope.module.css";

export function CoolingScope() {
  return (
    <section
      className={`shell ${styles.section}`}
      id="intervention"
      aria-labelledby="cooling-scope-title"
      tabIndex={-1}
    >
      <header className={styles.intro}>
        <h2 id="cooling-scope-title">Prévoir la climatisation, pièce par pièce</h2>
        <p>Une description même approximative des espaces et des accès aide à préciser votre demande.</p>
      </header>
      <dl className={styles.details}>
        <div>
          <dt>Les pièces</dt>
          <dd>Notez le nom, la surface approximative et l’usage habituel de chaque espace.</dd>
        </div>
        <div>
          <dt>Les besoins</dt>
          <dd>Signalez les moments où la chaleur se fait le plus sentir et les grandes ouvertures.</dd>
        </div>
        <div>
          <dt>Les emplacements</dt>
          <dd>Repérez les zones possibles à l’intérieur et à l’extérieur, avec les contraintes d’accès.</dd>
        </div>
      </dl>
    </section>
  );
}
