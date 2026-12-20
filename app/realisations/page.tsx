import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { ServiceQuote } from "@/components/site/service-page";
import { SiteFilm } from "@/components/site/site-film";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { routes, siteName } from "@/lib/site";
import { cabinetWork, coolingWork, facadeWork, foundationsWork, photos } from "@/lib/work";
import "./work.css";

const title = "Réalisations";
const description = "Découvrez les chantiers d’INFOR TRAV en photos et en vidéo, du ferraillage des fondations à la pose des unités de climatisation.";
const portfolio = [
  {
    ...facadeWork,
    detail: photos.corner,
    text: "Au-dessus des vitrines, l’ossature reste visible sur la gauche. Les panneaux rouges et gris déjà posés suivent l’angle du bâtiment.",
  },
  {
    ...foundationsWork,
    detail: photos.building,
    text: "Dans la tranchée, les armatures sont en place avant le coulage du béton. Sur la vue de l’immeuble, les murs en brique montent entre les dalles.",
    film: "chantiers" as const,
  },
  {
    ...cabinetWork,
    detail: photos.cables,
    text: "Les câbles arrivent par le haut de l’armoire. À l’intérieur, on distingue les cosses qui relient chaque câble aux barres de cuivre.",
    film: "installations" as const,
  },
  {
    ...coolingWork,
    detail: photos.indoor,
    text: "En toiture, les groupes extérieurs sont alignés derrière le muret. La vue intérieure montre une unité fixée au plafond, avec ses raccordements encore apparents.",
  },
];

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
      <ScrollReveal>
        {portfolio.map((entry) => (
          <section key={entry.id} id={entry.id} className={entry.id === cabinetWork.id ? "work-entry dark-section" : "work-entry"}>
            <div className="shell">
              <div className="work-pair" data-reveal={entry.id === facadeWork.id ? undefined : ""} data-reveal-image>
                <ProjectPhoto photo={entry.photo} eager={entry.id === facadeWork.id} sizes="(min-width: 85rem) 840px, (min-width: 40rem) 65vw, 100vw" />
                <ProjectPhoto photo={entry.detail} sizes="(min-width: 85rem) 580px, (min-width: 40rem) 45vw, 100vw" />
              </div>
              <div className="work-copy" data-reveal>
                <div>
                  <p className="trade-label">{entry.trade}</p>
                  <h2>{entry.photo.caption}</h2>
                </div>
                <div className="work-notes">
                  <p>{entry.text}</p>
                  {entry.film && <SiteFilm name={entry.film} />}
                </div>
              </div>
            </div>
          </section>
        ))}
        <ServiceQuote
          title="Quels travaux envisagez-vous ?"
          summary="Indiquez la ville et décrivez votre projet. Si une réalisation vous intéresse, précisez laquelle dans votre demande."
        />
      </ScrollReveal>
    </article>
  );
}
