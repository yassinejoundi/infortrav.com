import type { Metadata } from "next";
import { preload } from "react-dom";
import { About } from "@/components/home/about";
import { Fieldwork } from "@/components/home/fieldwork";
import { Hero } from "@/components/home/hero";
import { Preparation } from "@/components/home/preparation";
import { Services } from "@/components/home/services";
import { Work } from "@/components/home/work";
import { QuoteBand } from "@/components/site/quote-band";
import { siteName } from "@/lib/site";
import { cloudinaryImageUrl } from "@/lib/cloudinary";
import { photos } from "@/lib/work";
import "./home.css";

const title = "Construction et rénovation";
const description = "INFOR TRAV réalise vos travaux de construction, de rénovation, de finition, d’électricité et de climatisation. Découvrez les chantiers et demandez un devis.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: title + " | " + siteName,
    description,
    locale: "fr_MA",
    type: "website",
    url: "/",
    images: [{ url: cloudinaryImageUrl(photos.illustration.src, 1200, "jpg"), alt: photos.illustration.alt }],
  },
};

export default function Home() {
  preload(cloudinaryImageUrl("/medias/infortrav-hero-poster.jpg", 960), { as: "image", fetchPriority: "high" });

  return (
    <>
      <Hero />
      <Services />
      <Fieldwork />
      <Work />
      <About />
      <Preparation />
      <QuoteBand
        title="Décrivez votre chantier"
        summary="Indiquez la ville et les travaux envisagés pour préparer votre demande de devis."
        image={photos.hero.src}
      />
    </>
  );
}
