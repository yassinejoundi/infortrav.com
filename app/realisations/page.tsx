import type { Metadata } from "next";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { routes } from "@/lib/site";
import { photos, selectedWork } from "@/lib/work";

const description = "Des exemples en images, des fondations aux finitions et aux installations de climatisation.";

export const metadata: Metadata = {
  title: "Réalisations",
  description,
  alternates: { canonical: routes.work },
};

const projects = [
  { id: "fondations", photo: photos.foundations, trade: "Construction" },
  ...selectedWork,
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
