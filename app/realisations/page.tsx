import type { Metadata } from "next";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { routes } from "@/lib/site";
import { cabinetWork, foundationsWork, selectedWork } from "@/lib/work";

const description = "Des exemples en images, des fondations aux finitions, en passant par l’électricité et la climatisation.";

export const metadata: Metadata = {
  title: "Réalisations",
  description,
  alternates: { canonical: routes.work },
};

const projects = [
  foundationsWork,
  ...selectedWork,
  cabinetWork,
];

export default function WorkPage() {
  return (
    <article className="shell destination">
      <header className="destination-intro">
        <h1>Réalisations</h1>
        <p>{description}</p>
        <QuoteLink />
      </header>
      {projects.map(({ id, photo, trade }) => (
        <section key={id} id={id} className="destination-row">
          <div>
            <p>{trade}</p>
            <h2>{photo.caption}</h2>
          </div>
          <ProjectPhoto photo={photo} sizes="(min-width: 85rem) 685px, (min-width: 48rem) 50vw, calc(100vw - 2rem)" />
        </section>
      ))}
    </article>
  );
}
