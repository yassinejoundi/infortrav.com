export function QuotePreparation() {
  return (
    <section className="services-preparation" aria-labelledby="services-preparation-title">
      <div className="shell services-preparation-inner" data-service-reveal>
        <h2 id="services-preparation-title">Préparez votre demande</h2>
        <dl>
          <div>
            <dt>Le lieu</dt>
            <dd>Donnez la ville du chantier et le type de bâtiment.</dd>
          </div>
          <div>
            <dt>Les travaux</dt>
            <dd>Listez les travaux souhaités et les pièces ou surfaces concernées.</dd>
          </div>
          <div>
            <dt>L’état actuel</dt>
            <dd>Précisez ce qui est déjà en place et ce que vous souhaitez conserver.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
