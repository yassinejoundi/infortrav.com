import { SectionReveal } from "@/components/services/section-reveal";

const preparationDetails = [
  {
    number: "01",
    title: "Le lieu",
    description: "Indiquez la ville, le type de bâtiment et les pièces concernées.",
  },
  {
    number: "02",
    title: "Les surfaces",
    description: "Partagez les dimensions dont vous disposez et quelques photos de l’existant.",
  },
  {
    number: "03",
    title: "L’accès",
    description: "Signalez si le logement est occupé ou si l’activité continue, puis les zones et horaires à préserver.",
  },
];

export function RenovationPreparation() {
  return (
    <section className="renovation-preparation" aria-labelledby="renovation-preparation-title">
      <div className="shell renovation-preparation-inner">
        <SectionReveal className="renovation-preparation-copy" direction="left">
          <p className="trade-label">Avant le devis</p>
          <h2 id="renovation-preparation-title">Trois repères pour préciser votre demande.</h2>
          <p>Vous pouvez partager ce que vous connaissez déjà et indiquer ce qui reste à confirmer.</p>
        </SectionReveal>
        <ol className="renovation-preparation-list">
          {preparationDetails.map(({ number, title, description }, index) => (
            <li className="renovation-preparation-item" key={number}>
              <SectionReveal direction="right" delay={index * 0.08}>
                <span className="renovation-preparation-number" aria-hidden="true">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </SectionReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
