import { QuoteLink } from "@/components/site/quote-link";

export function HomeQuote() {
  return (
    <section className="home-quote" aria-labelledby="quote-title">
      <div className="shell home-quote-inner">
        <div>
          <h2 id="quote-title">Parlons de vos travaux</h2>
          <p>Indiquez la ville et décrivez les travaux que vous envisagez.</p>
        </div>
        <QuoteLink inverted />
      </div>
    </section>
  );
}
