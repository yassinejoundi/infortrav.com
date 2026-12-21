"use client";

import { FaqDisclosure } from "@/components/site/faq-disclosure";
import { motion } from "motion/react";
import { scrollReveal } from "@/lib/scroll-motion";

const questions = [
  {
    question: "Je construis. Que faut-il préciser ?",
    answer: "Indiquez la ville, l’usage du bâtiment et la surface prévue si vous la connaissez. Précisez si vous avez déjà un plan ou si le chantier a commencé.",
  },
  {
    question: "Comment décrire une rénovation ?",
    answer: "Pour chaque pièce, indiquez ce que vous gardez et ce qui doit changer. Par exemple, dans une cuisine, vous pouvez conserver le sol et déplacer les prises.",
  },
  {
    question: "Et si mon projet concerne plusieurs métiers ?",
    answer: "Réunissez les travaux dans un même message. Pour un bureau, précisez par exemple où vous souhaitez des prises et quelles pièces sont à climatiser.",
  },
];

export function Preparation() {
  return (
    <section className="shell preparation section-intro quote-faq" aria-labelledby="prep-title">
      <motion.h2 id="prep-title" {...scrollReveal("right")}>Préparer votre demande de devis</motion.h2>
      <div>
        {questions.map(({ question, answer }) => (
          <FaqDisclosure key={question} question={question} answer={answer} />
        ))}
      </div>
    </section>
  );
}
