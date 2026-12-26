import { BuildingsIcon, HouseLineIcon } from "@phosphor-icons/react/ssr";
import { SectionReveal } from "@/components/services/section-reveal";

export function ConstructionScope() {
  return (
    <section className="shell construction-scope" id="intervention" aria-labelledby="construction-scope-title" tabIndex={-1}>
      <SectionReveal className="construction-scope-intro" direction="left">
        <p className="trade-label">Périmètre du projet</p>
        <h2 id="construction-scope-title">Quel bâtiment souhaitez-vous construire&nbsp;?</h2>
        <p>Le type de bâtiment, sa surface et son usage aident à préciser votre demande.</p>
      </SectionReveal>
      <dl className="construction-scope-types">
        <SectionReveal className="construction-scope-type" direction="right" delay={0.08}>
          <div className="construction-scope-type-heading">
            <HouseLineIcon size={28} aria-hidden="true" />
            <dt>Logement</dt>
          </div>
          <dd>Indiquez la surface envisagée, le nombre de niveaux et les pièces souhaitées.</dd>
        </SectionReveal>
        <SectionReveal className="construction-scope-type" direction="right" delay={0.16}>
          <div className="construction-scope-type-heading">
            <BuildingsIcon size={28} aria-hidden="true" />
            <dt>Local professionnel</dt>
          </div>
          <dd>Décrivez l’activité prévue et les espaces à prévoir, comme un atelier ou un accueil.</dd>
        </SectionReveal>
      </dl>
    </section>
  );
}
