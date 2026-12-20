import { PhoneIcon } from "@phosphor-icons/react/ssr";
import { contact } from "@/lib/site";
import { QuoteLink } from "@/components/site/quote-link";

export function HomeQuote() {
  return (
    <section className="home-quote" aria-labelledby="quote-title">
      <div className="shell home-quote-inner">
        <div data-reveal>
          <h2 id="quote-title">Parlons de votre chantier</h2>
          <p>Dans quelle ville et pour quels travaux souhaitez-vous un devis ?</p>
        </div>
        <div className="quote-options">
          <QuoteLink inverted />
          <a className="text-action" href={contact.phoneHref}>
            <PhoneIcon size={20} aria-hidden /> Appeler le {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
