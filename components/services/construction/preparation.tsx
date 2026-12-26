import { SectionReveal } from "@/components/services/section-reveal";

export function ConstructionPreparation() {
  return (
    <section className="construction-preparation" id="construction-preparation" aria-labelledby="construction-preparation-title">
      <div className="shell construction-preparation-inner">
        <SectionReveal className="construction-preparation-copy" direction="left">
          <p className="trade-label">Préparer la demande</p>
          <h2 id="construction-preparation-title">Rassemblez les premiers repères du chantier.</h2>
          <p>Notez ce que vous connaissez déjà. Vous pouvez signaler les dimensions qui restent à confirmer.</p>
        </SectionReveal>
        <dl className="construction-preparation-list">
          <SectionReveal className="construction-preparation-item" direction="right" delay={0.08}>
            <dt>Le terrain</dt>
            <dd>Indiquez la ville et les conditions d’accès au site que vous connaissez.</dd>
          </SectionReveal>
          <SectionReveal className="construction-preparation-item" direction="right" delay={0.16}>
            <dt>Les plans</dt>
            <dd>Joignez un plan ou un croquis si vous en avez. Sinon, notez la surface et le nombre de niveaux envisagés.</dd>
          </SectionReveal>
          <SectionReveal className="construction-preparation-item" direction="right" delay={0.24}>
            <dt>L’avancement</dt>
            <dd>Précisez si le chantier a commencé, ce qui est déjà réalisé et les travaux encore à prévoir.</dd>
          </SectionReveal>
        </dl>
      </div>
    </section>
  );
}
