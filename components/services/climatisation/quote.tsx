import { PhoneIcon } from "@phosphor-icons/react/ssr";
import { CldImage } from "next-cloudinary";
import { QuoteLink } from "@/components/site/quote-link";
import { technicalServices } from "@/lib/services";
import { contact } from "@/lib/site";
import styles from "./quote.module.css";
import { cloudinaryConfig, cloudinaryPublicId } from "@/lib/cloudinary";

export function CoolingQuote() {
  return (
    <section className={`dark-section ${styles.section}`} aria-labelledby="cooling-quote-title">
      <CldImage
        config={cloudinaryConfig}
        className={styles.image}
        src={cloudinaryPublicId("/medias/climatisation-quote-generated.webp")}
        alt=""
        fill
        sizes="100vw"
        loading="lazy"
      />
      <span className={styles.caption}>Image d’illustration</span>
      <div className={`shell ${styles.inner}`}>
        <div className={styles.copy}>
          <p className="trade-label">Demander un devis</p>
          <h2 id="cooling-quote-title">Parlons de votre climatisation.</h2>
          <p>Indiquez la ville du chantier et les pièces que vous souhaitez équiper.</p>
        </div>
        <div className={`${styles.actions} portfolio-actions`}>
          <QuoteLink service={technicalServices[1].id} />
          <a className="text-action" href={contact.phoneHref}>
            <PhoneIcon size={18} aria-hidden="true" /> Appeler le {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
