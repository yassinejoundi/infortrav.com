import type { Metadata } from "next";
import { AboutContent } from "./about-content";
import { routes, siteName, contact } from "@/lib/site";
import { photos } from "@/lib/work";
import { cloudinaryImageUrl } from "@/lib/cloudinary";
import "./about.css";

const title = "À propos";
const description = `Basée à ${contact.city}, INFOR TRAV réunit cinq métiers du bâtiment, de la construction à la climatisation. Découvrez notre équipe et nos chantiers.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: routes.about },
  openGraph: {
    title: title + " | " + siteName,
    description,
    locale: "fr_MA",
    type: "website",
    url: routes.about,
    images: [{ url: cloudinaryImageUrl(photos.storefront.src, 1200, "jpg"), alt: photos.storefront.alt }],
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
