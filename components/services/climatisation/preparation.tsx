import { FaqDisclosure } from "@/components/site/faq-disclosure";
import styles from "./preparation.module.css";

const questions = [
  {
    question: "Faut-il connaître les surfaces exactes ?",
    answer: "Non. Une estimation aide à présenter les pièces. Vous pouvez préciser que les dimensions restent à confirmer.",
  },
  {
    question: "Que préciser pour plusieurs pièces ?",
    answer: "Listez chaque espace, son usage et les moments où il est occupé. Mentionnez les pièces utilisées en même temps.",
  },
  {
    question: "Et si l’emplacement extérieur reste à définir ?",
    answer: "Indiquez les possibilités, comme une terrasse, une cour ou une toiture, ainsi que les contraintes d’accès.",
  },
];

export function CoolingPreparation() {
  return (
    <section className={styles.section} aria-labelledby="cooling-preparation-title">
      <div className={`shell ${styles.inner}`}>
        <div className={styles.intro}>
          <h2 id="cooling-preparation-title">Préparer votre demande</h2>
          <p>Quelques repères sur les pièces et les accès aident à décrire votre projet, même sans plan détaillé.</p>
        </div>
        <div className={styles.questions}>
          {questions.map(({ question, answer }) => (
            <FaqDisclosure key={question} question={question} answer={answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
