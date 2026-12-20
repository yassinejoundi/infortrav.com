import type { Metadata } from "next";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { routes } from "@/lib/site";
import { photos } from "@/lib/work";

const description = "INFOR TRAV réunit cinq métiers du bâtiment et des installations techniques.";

export const metadata: Metadata = {
  title: "À propos",
  description,
  alternates: { canonical: routes.about },
};

export default function AboutPage() {
  return (
    <article className="shell destination">
      <header className="destination-intro">
        <h1>À propos d’INFOR TRAV</h1>
        <p>{description}</p>
        <QuoteLink />
      </header>
      <section className="destination-row">
        <div>
          <h2>Les métiers de l’entreprise</h2>
          <p>INFOR TRAV réalise des travaux de construction, de rénovation et de finition, ainsi que des installations électriques et de climatisation.</p>
        </div>
        <ProjectPhoto photo={photos.storefront} sizes="(min-width: 85rem) 685px, (min-width: 48rem) 50vw, calc(100vw - 2rem)" />
      </section>
    </article>
  );
}
