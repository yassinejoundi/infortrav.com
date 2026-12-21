import type { Metadata } from "next";
import { WorkContent } from "./work-content";
import { routes, siteName } from "@/lib/site";
import { facadeWork } from "@/lib/work";
import "./work.css";

const title = "Réalisations";
const description = "Découvrez les chantiers d’INFOR TRAV en photos et en vidéo, du ferraillage des fondations à la pose des unités de climatisation.";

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
  return <WorkContent />;
}
