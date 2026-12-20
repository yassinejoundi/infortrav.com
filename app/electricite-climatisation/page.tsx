import type { Metadata } from "next";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ProjectPhoto } from "@/components/site/project-photo";
import { QuoteLink } from "@/components/site/quote-link";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { ServiceHero, ServiceIndex } from "@/components/site/service-page";
import { serviceGroups, technicalServices } from "@/lib/services";
import { routes, siteName } from "@/lib/site";
import { photos } from "@/lib/work";
import "./technical.css";

const title = serviceGroups[1].title;
const description = "INFOR TRAV réalise vos installations électriques et de climatisation dans les logements et les locaux professionnels. Découvrez les chantiers et demandez un devis.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: routes.technical },
  openGraph: {
    title: title + " | " + siteName,
    description,
    locale: "fr_MA",
    type: "website",
    url: routes.technical,
    images: [{ url: photos.rooftop.src, alt: photos.rooftop.alt }],
  },
};

const [power, cooling] = technicalServices;

export default function TechnicalPage() {
  return (
    <ScrollReveal>
      <article className="technical">
        <ServiceHero
          title={title}
          label="Installations techniques"
          summary="INFOR TRAV réalise vos installations électriques et de climatisation, en construction neuve comme en rénovation."
          photo={photos.rooftop}
          film="installations"
        />
        <ServiceIndex services={technicalServices} />

        <section className="shell destination-row" id={power.id}>
          <div>
            <h2>{power.name}</h2>
            <p>{power.description}</p>
            <QuoteLink service={power.id} />
          </div>
        </section>

        <section className="shell destination-row" id={cooling.id}>
          <div>
            <h2>{cooling.name}</h2>
            <p>{cooling.description}</p>
            <Link href={routes.work + "#climatisation-toiture"} className="text-action">
              Voir cette réalisation <ArrowUpRightIcon size={17} aria-hidden />
            </Link>
          </div>
          <ProjectPhoto photo={photos.outdoor} sizes="(min-width: 48rem) 50vw, 100vw" />
        </section>
      </article>
    </ScrollReveal>
  );
}
