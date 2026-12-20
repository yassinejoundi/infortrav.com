import type { Metadata } from "next";
import { About } from "@/components/home/about";
import { Fieldwork } from "@/components/home/fieldwork";
import { Hero } from "@/components/home/hero";
import { Preparation } from "@/components/home/preparation";
import { Services } from "@/components/home/services";
import { Work } from "@/components/home/work";
import { QuoteBand } from "@/components/site/quote-band";
import { ScrollReveal } from "@/components/site/scroll-reveal";
import { siteName } from "@/lib/site";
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
    images: [{ url: photos.illustration.src, alt: photos.illustration.alt }],
  },
};

export default function Home() {
  return (
    <ScrollReveal>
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
    </ScrollReveal>
  );
}
