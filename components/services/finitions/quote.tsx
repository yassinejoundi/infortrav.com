import { PhoneIcon } from "@phosphor-icons/react/ssr";
import { CldImage } from "next-cloudinary";
import { QuoteLink } from "@/components/site/quote-link";
import { SectionReveal } from "@/components/services/section-reveal";
import { contact } from "@/lib/site";
import { cloudinaryConfig, cloudinaryPublicId } from "@/lib/cloudinary";

export function FinishesQuote() {
  return (
    <section className="finishes-quote" aria-labelledby="finishes-quote-title">
      <CldImage
        config={cloudinaryConfig}
        className="finishes-quote-image"
        src={cloudinaryPublicId("/medias/finitions-quote-generated.webp")}
        alt=""
        fill
        sizes="100vw"
        loading="lazy"
      />
      <span className="finishes-quote-caption">Image d’illustration</span>
      <div className="shell finishes-quote-inner">
        <SectionReveal className="finishes-quote-copy" direction="left">
          <p className="trade-label">Demander un devis</p>
          <h2 id="finishes-quote-title">Une finition bien cadrée commence par vos détails.</h2>
          <p>Indiquez la surface à traiter, son état et le rendu attendu. Ajoutez une photo si elle peut préciser votre demande.</p>
        </SectionReveal>
        <SectionReveal className="finishes-quote-actions portfolio-actions" direction="right" delay={0.08}>
          <QuoteLink service="finitions" />
          <a className="text-action" href={contact.phoneHref}>
            <PhoneIcon size={18} aria-hidden="true" /> Appeler le {contact.phone}
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
