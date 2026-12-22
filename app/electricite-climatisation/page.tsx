import type { Metadata } from "next";
import { TechnicalPageContent } from "@/components/services/technical-page-content";
import { serviceGroups } from "@/lib/services";
import { routes, siteName } from "@/lib/site";
import { photos } from "@/lib/work";
import { cloudinaryImageUrl } from "@/lib/cloudinary";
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
    images: [{ url: cloudinaryImageUrl(photos.technicalHero.src, 1200, "jpg"), alt: photos.technicalHero.alt }],
  },
};

export default function TechnicalPage() {
  return <TechnicalPageContent />;
}
