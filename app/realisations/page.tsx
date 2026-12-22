import type { Metadata } from "next";
import { WorkContent } from "./work-content";
import { routes, siteName } from "@/lib/site";
import { facadeWork } from "@/lib/work";
import { cloudinaryImageUrl } from "@/lib/cloudinary";
import "./work.css";

const title = "Réalisations";
const description = "Parcourez en images les chantiers d’INFOR TRAV, de la construction aux installations électriques et de climatisation.";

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
    images: [{ url: cloudinaryImageUrl(facadeWork.photo.src, 1200, "jpg"), alt: facadeWork.photo.alt }],
  },
};

export default function WorkPage() {
  return <WorkContent />;
}
