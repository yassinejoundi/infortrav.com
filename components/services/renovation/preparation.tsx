export function RenovationPreparation() {
  return (
    <section className="renovation-preparation" aria-labelledby="renovation-preparation-title">
      <div className="shell">
        <h2 id="renovation-preparation-title">Préparer votre demande de devis</h2>
        <dl data-service-reveal>
          <div>
            <dt>Le lieu</dt>
            <dd>Donnez la ville et le type de bâtiment.</dd>
          </div>
          <div>
            <dt>La surface</dt>
            <dd>Estimez la taille des espaces à reprendre ou indiquez les dimensions dont vous disposez.</dd>
          </div>
          <div>
            <dt>Les photos utiles</dt>
            <dd>Préparez une vue d’ensemble et un gros plan sur les zones qui demandent une reprise.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
