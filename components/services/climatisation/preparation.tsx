import { FaqDisclosure } from "@/components/site/faq-disclosure";

const questions = [
  { question: "Et si je ne connais pas la surface exacte ?", answer: "Indiquez les dimensions approximatives ou joignez un plan, si vous en avez un. Précisez la hauteur sous plafond si elle varie d’une pièce à l’autre." },
  { question: "Que faut-il signaler pour un local professionnel ?", answer: "Indiquez les horaires d’occupation, le nombre habituel de personnes et les zones qui doivent rester accessibles pendant les travaux." },
  { question: "Quelles photos peuvent aider ?", answer: "Prenez une vue d’ensemble de chaque pièce concernée, puis du mur ou du plafond envisagé et de l’espace extérieur disponible." },
];

export function CoolingPreparation() {
  return (
    <section className="bg-(--surface) py-(--section-space)" aria-labelledby="cooling-preparation-title">
      <div className="shell quote-faq">
        <div data-service-reveal>
          <h2 id="cooling-preparation-title" className="max-w-[15ch]">Préparer votre devis</h2>
        </div>
        <div>
          {questions.map(({ question, answer }) => (
            <FaqDisclosure key={question} question={question} answer={answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
