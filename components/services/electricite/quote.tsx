import { PhoneIcon } from "@phosphor-icons/react/ssr";
import { CldImage } from "next-cloudinary";
import { QuoteLink } from "@/components/site/quote-link";
import { SectionReveal } from "@/components/services/section-reveal";
import { technicalServices } from "@/lib/services";
import { contact } from "@/lib/site";
import { cloudinaryConfig, cloudinaryPublicId } from "@/lib/cloudinary";
import styles from "./quote.module.css";

export function ElectricityQuote() {
  return (
    <section className={styles.section} aria-labelledby="electricity-quote-title">
      <CldImage
        config={cloudinaryConfig}
        className={styles.image}
        src={cloudinaryPublicId("/medias/electricite-quote-generated.webp")}
        alt=""
        fill
        sizes="100vw"
        loading="lazy"
      />
      <span className={styles.caption}>Image d’illustration</span>
      <div className={`shell ${styles.inner}`}>
        <SectionReveal className={styles.copy} direction="left">
          <p className="trade-label">Demander un devis</p>
          <h2 id="electricity-quote-title">Parlons de votre installation.</h2>
          <p>Indiquez la ville, les pièces concernées et les travaux électriques à prévoir.</p>
        </SectionReveal>
        <SectionReveal className={`${styles.actions} portfolio-actions`} direction="right" delay={0.08}>
          <QuoteLink service={technicalServices[0].id} />
          <a className="text-action" href={contact.phoneHref}>
            <PhoneIcon size={18} aria-hidden="true" /> Appeler le {contact.phone}
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
