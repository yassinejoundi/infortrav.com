import { FaqDisclosure } from "@/components/site/faq-disclosure";
import { SectionReveal } from "@/components/services/section-reveal";

const questions = [
  { question: "Puis-je demander un devis sans plan ?", answer: "Oui. Indiquez la ville, les pièces concernées et ce que vous souhaitez ajouter ou déplacer. Un croquis ou des photos peuvent aider à préciser votre demande." },
  { question: "Que préciser si les lieux restent occupés ?", answer: "Indiquez les pièces qui doivent rester accessibles et les horaires pendant lesquels vous utilisez les lieux." },
  { question: "Puis-je prévoir la climatisation en même temps ?", answer: "Oui. Décrivez les deux besoins dans votre demande et indiquez les pièces où vous souhaitez installer les unités de climatisation." },
];

export function ElectricityPreparation() {
  return (
    <section className="bg-(--surface) py-(--section-space)" aria-labelledby="electricity-preparation-title">
      <div className="shell quote-faq">
        <SectionReveal direction="left">
          <h2 id="electricity-preparation-title" className="max-w-[15ch]">Préparer votre demande</h2>
        </SectionReveal>
        <SectionReveal direction="right" delay={0.08}>
          {questions.map(({ question, answer }) => (
            <FaqDisclosure key={question} question={question} answer={answer} />
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
