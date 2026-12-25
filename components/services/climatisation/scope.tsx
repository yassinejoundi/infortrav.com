export function CoolingScope() {
  return (
    <section className="shell grid scroll-mt-3 gap-(--portfolio-gap) py-(--section-space)" id="intervention" aria-labelledby="cooling-scope-title" tabIndex={-1}>
      <header className="grid items-end gap-3 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8" data-service-reveal>
        <h2 id="cooling-scope-title" className="max-w-[15ch]">Les pièces à climatiser</h2>
        <p className="md:justify-self-end">Dites si vous souhaitez équiper une seule pièce ou plusieurs espaces utilisés en même temps.</p>
      </header>
      <div className="grid gap-6 border-t border-(--divider) pt-6 md:grid-cols-2 md:gap-12" data-service-reveal>
        <div className="grid content-start gap-2">
          <h3 className="text-xl leading-snug font-semibold">Première installation</h3>
          <p>Indiquez l’usage des pièces, leur surface et les moments où elles chauffent le plus.</p>
        </div>
        <div className="grid content-start gap-2">
          <h3 className="text-xl leading-snug font-semibold">Remplacement d’un appareil</h3>
          <p>Décrivez les unités déjà en place et dites si leur emplacement vous convient.</p>
        </div>
      </div>
    </section>
  );
}
