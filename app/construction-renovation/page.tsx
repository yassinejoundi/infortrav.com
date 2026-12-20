import type { Metadata } from "next";
import { BuildingPageContent } from "@/components/services/building-page-content";
import { serviceGroups } from "@/lib/services";
import { routes, siteName } from "@/lib/site";
import { photos } from "@/lib/work";
import "./building.css";

const title = serviceGroups[0].title;
const description = "Construction neuve, rénovation de bâtiments et travaux de finition. Découvrez les interventions d’INFOR TRAV et demandez un devis pour votre projet.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: routes.building },
  openGraph: {
    title: title + " | " + siteName,
    description,
    locale: "fr_MA",
    type: "website",
    url: routes.building,
    images: [{ url: photos.villa.src, alt: photos.villa.alt }],
  },
};

export default function BuildingPage() {
  return <BuildingPageContent title={title} />;
}
