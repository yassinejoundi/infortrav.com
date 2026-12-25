export function FinishesPreparation() {
  return (
    <section className="finishes-preparation" aria-labelledby="finishes-preparation-title">
      <div className="shell">
        <h2 id="finishes-preparation-title">Les détails utiles pour le devis</h2>
        <dl data-service-reveal>
          <div>
            <dt>Les dimensions</dt>
            <dd>Donnez la surface à traiter si vous la connaissez, ou les dimensions approximatives de la zone.</dd>
          </div>
          <div>
            <dt>L’état du support</dt>
            <dd>Signalez les fissures, les marques ou les zones déjà couvertes qui nécessitent une reprise.</dd>
          </div>
          <div>
            <dt>Le rendu souhaité</dt>
            <dd>Une photo de référence peut aider à préciser la teinte, la texture ou l’aspect recherché.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
