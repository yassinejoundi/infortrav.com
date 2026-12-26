import { SectionReveal } from "@/components/services/section-reveal";

export function ProjectBrief() {
  return (
    <section className="services-project-brief" aria-labelledby="services-project-brief-title">
      <div className="shell services-project-brief-inner">
        <SectionReveal direction="left" className="services-project-brief-copy">
          <p className="trade-label">Préparer votre demande</p>
          <h2 id="services-project-brief-title">Décrivez le projet dans son ensemble.</h2>
          <p>
            Quand plusieurs métiers se croisent, indiquez les espaces concernés et l’ordre prévu des travaux. Vous pouvez réunir ces informations dans une même demande.
          </p>
        </SectionReveal>
        <SectionReveal direction="right" className="services-project-brief-details">
          <dl>
            <div>
              <dt>Le lieu</dt>
              <dd>Ville, type de bâtiment et pièces ou surfaces concernées.</dd>
            </div>
            <div>
              <dt>Les travaux</dt>
              <dd>Métiers concernés, tâches souhaitées et ordre prévu.</dd>
            </div>
            <div>
              <dt>L’existant</dt>
              <dd>Équipements déjà en place et éléments à conserver.</dd>
            </div>
          </dl>
        </SectionReveal>
      </div>
    </section>
  );
}
