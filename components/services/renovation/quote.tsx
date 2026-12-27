import { PhoneIcon } from "@phosphor-icons/react/ssr";
import { CldImage } from "next-cloudinary";
import { QuoteLink } from "@/components/site/quote-link";
import { SectionReveal } from "@/components/services/section-reveal";
import { contact } from "@/lib/site";
import { cloudinaryConfig, cloudinaryPublicId } from "@/lib/cloudinary";

export function RenovationQuote() {
  return (
    <section className="renovation-quote dark-section" aria-labelledby="renovation-quote-title">
      <CldImage
        config={cloudinaryConfig}
        className="renovation-quote-image"
        src={cloudinaryPublicId("/medias/renovation-quote-generated.webp")}
        alt=""
        fill
        sizes="100vw"
        loading="lazy"
      />
      <span className="renovation-quote-caption" aria-hidden="true">Image d’illustration</span>
      <div className="shell renovation-quote-inner">
        <SectionReveal className="renovation-quote-copy" direction="left">
          <p className="trade-label">Demander un devis</p>
          <h2 id="renovation-quote-title">Parlons de votre rénovation.</h2>
          <p>
            Indiquez la ville, les pièces à reprendre et les surfaces que vous connaissez. Ajoutez des photos si vous en avez.
          </p>
        </SectionReveal>
        <SectionReveal className="renovation-quote-actions portfolio-actions" direction="right" delay={0.08}>
          <QuoteLink service="renovation" />
          <a className="text-action" href={contact.phoneHref}>
            <PhoneIcon size={18} aria-hidden="true" /> Appeler le {contact.phone}
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
