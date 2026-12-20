import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { routes, siteName } from "@/lib/site";
import { cabinetWork, coolingWork, facadeWork, foundationsWork } from "@/lib/work";
import "./work.css";

const title = "Réalisations";
const description = "Découvrez les chantiers d’INFOR TRAV en photos et en vidéo, du ferraillage des fondations à la pose des unités de climatisation.";
const portfolio = [facadeWork, foundationsWork, cabinetWork, coolingWork];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: routes.work },
  openGraph: {
    title: title + " | " + siteName,
    description,
    locale: "fr_MA",
    type: "website",
    url: routes.work,
    images: [{ url: facadeWork.photo.src, alt: facadeWork.photo.alt }],
  },
};

export default function WorkPage() {
  return (
    <article>
      <header className="shell work-intro">
        <div>
          <p className="trade-label">Chantiers INFOR TRAV</p>
          <h1>{title}</h1>
        </div>
        <div>
          <p>Suivez nos équipes sur le chantier, des premières armatures aux derniers panneaux de façade.</p>
          <QuoteLink />
        </div>
      </header>
      <nav className="shell work-index" aria-label="Réalisations par métier">
        {portfolio.map(({ id, trade }) => (
          <a key={id} href={"#" + id}>
            {trade} <ArrowDownIcon size={20} aria-hidden />
          </a>
        ))}
      </nav>
      {portfolio.map(({ id, photo, trade }) => (
        <section key={id} id={id} className="shell destination-row">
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
