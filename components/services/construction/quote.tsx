import { PhoneIcon } from "@phosphor-icons/react/ssr";
import { CldImage } from "next-cloudinary";
import { QuoteLink } from "@/components/site/quote-link";
import { contact } from "@/lib/site";
import { cloudinaryConfig, cloudinaryPublicId } from "@/lib/cloudinary";
import { SectionReveal } from "@/components/services/section-reveal";

export function ConstructionQuote() {
  return (
    <section className="construction-quote dark-section" aria-labelledby="construction-quote-title">
      <CldImage
        config={cloudinaryConfig}
        className="construction-quote-image"
        src={cloudinaryPublicId("/medias/construction-quote-generated.webp")}
        alt=""
        fill
        sizes="100vw"
        loading="lazy"
      />
      <span className="construction-quote-caption" aria-hidden="true">Image d’illustration</span>
      <div className="shell construction-quote-inner">
        <SectionReveal className="construction-quote-copy" direction="left">
          <p className="trade-label">Demander un devis</p>
          <h2 id="construction-quote-title">Parlons de votre construction.</h2>
          <p>
            Indiquez la ville, le type de bâtiment et les travaux envisagés. Mentionnez les plans ou une estimation de surface si vous en avez.
          </p>
        </SectionReveal>
        <SectionReveal className="construction-quote-actions portfolio-actions" direction="right" delay={0.08}>
          <QuoteLink service="construction" />
          <a className="text-action" href={contact.phoneHref}>
            <PhoneIcon size={18} aria-hidden="true" /> Appeler le {contact.phone}
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
