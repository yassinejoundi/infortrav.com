import { ArrowDownIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { PhotoPair } from "./photo-pair";
import { QuoteLink } from "@/components/site/quote-link";
import { QuoteBand } from "@/components/site/quote-band";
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
    text: "La pose se poursuit au-dessus des vitrines. À l’angle du bâtiment, les panneaux rouges et gris encadrent la fenêtre de l’étage.",
  },
  {
    ...foundationsWork,
    detail: photos.building,
    text: "Dans la tranchée, les armatures sont en place avant le coulage du béton. Sur l’immeuble en construction, les murs de brique prennent forme entre les dalles.",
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
          <p>Découvrez nos travaux en images, des fondations aux équipements de toiture.</p>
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
          <section
            key={entry.id}
            id={entry.id}
            aria-labelledby={entry.id + "-title"}
            className={entry.id === cabinetWork.id ? "work-entry dark-section" : "work-entry"}
          >
            <div className="shell">
              <PhotoPair
                photos={[entry.photo, entry.detail]}
                trade={entry.trade}
                lead={entry.id === facadeWork.id}
              />
              <div className="work-copy" data-reveal>
                <div>
                  <p className="trade-label">{entry.trade}</p>
                  <h2 id={entry.id + "-title"}>{entry.photo.caption}</h2>
                </div>
                <div className="work-notes">
                  <p>{entry.text}</p>
                  {"film" in entry && <SiteFilm name={entry.film} />}
                </div>
              </div>
            </div>
          </section>
        ))}
        <QuoteBand
          title="Décrivez le résultat souhaité"
          summary="Si une réalisation vous intéresse, indiquez laquelle et ce que vous aimeriez reprendre pour votre chantier."
          image={photos.facade.src}
        />
      </ScrollReveal>
    </article>
  );
}
