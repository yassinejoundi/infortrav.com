import { PhoneIcon } from "@phosphor-icons/react/ssr";
import { CldImage } from "next-cloudinary";
import { QuoteLink } from "@/components/site/quote-link";
import { cloudinaryConfig, cloudinaryPublicId } from "@/lib/cloudinary";
import { contact } from "@/lib/site";
import { SectionReveal } from "@/components/services/section-reveal";

export function ServicesQuote() {
  return (
    <section className="services-quote dark-section" aria-labelledby="services-quote-title">
      <CldImage
        config={cloudinaryConfig}
        className="services-quote-image"
        src={cloudinaryPublicId("/medias/services-quote-generated.webp")}
        alt=""
        fill
        sizes="100vw"
        loading="lazy"
      />
      <div className="shell services-quote-inner">
        <SectionReveal direction="left" className="services-quote-copy">
          <p className="trade-label">Demander un devis</p>
          <h2 id="services-quote-title">Parlons de votre chantier.</h2>
          <p>
            Décrivez votre projet en quelques mots. Si plusieurs métiers sont concernés, indiquez les travaux à prévoir dans la même demande.
          </p>
        </SectionReveal>
        <SectionReveal direction="right" className="services-quote-actions portfolio-actions">
          <QuoteLink />
          <a className="text-action" href={contact.phoneHref}>
            <PhoneIcon size={18} aria-hidden /> Appeler le {contact.phone}
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
