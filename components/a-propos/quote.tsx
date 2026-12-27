import { PhoneIcon } from "@phosphor-icons/react/ssr";
import { CldImage } from "next-cloudinary";
import { SectionReveal } from "@/components/services/section-reveal";
import { QuoteLink } from "@/components/site/quote-link";
import { cloudinaryConfig, cloudinaryPublicId } from "@/lib/cloudinary";
import { contact } from "@/lib/site";
import styles from "./quote.module.css";

export function AboutQuote() {
  return (
    <section className={styles.section} aria-labelledby="about-quote-title">
      <SectionReveal direction="right" kind="media" className={styles.photo}>
        <CldImage
          config={cloudinaryConfig}
          className={styles.image}
          src={cloudinaryPublicId("/medias/about-quote-generated.webp")}
          alt=""
          fill
          sizes="(min-width: 56rem) 72vw, 100vw"
          loading="lazy"
        />
      </SectionReveal>
      <span className={styles.caption}>Image d’illustration</span>
      <div className={`shell ${styles.inner}`}>
        <SectionReveal direction="left" className={styles.copy}>
          <p className="trade-label">Contacter INFOR TRAV</p>
          <h2 id="about-quote-title">Parlons de votre projet.</h2>
          <p>Indiquez où se trouve votre chantier et ce que vous souhaitez construire, rénover ou installer.</p>
        </SectionReveal>
        <SectionReveal direction="right" delay={0.08} className={`${styles.actions} portfolio-actions`}>
          <QuoteLink />
          <a className="text-action" href={contact.phoneHref}>
            <PhoneIcon size={20} aria-hidden="true" /> Appeler le {contact.phone}
          </a>
        </SectionReveal>
      </div>
    </section>
  );
}
