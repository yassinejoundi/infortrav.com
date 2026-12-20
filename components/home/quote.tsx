import { QuoteLink } from "@/components/site/quote-link";

export function HomeQuote() {
  return (
    <section className="home-quote" aria-labelledby="quote-title">
      <div className="shell home-quote-inner">
        <div data-reveal>
          <h2 id="quote-title">Parlons de vos travaux</h2>
          <p>Indiquez la ville et décrivez les travaux que vous envisagez.</p>
        </div>
        <div data-reveal="0.1"><QuoteLink inverted /></div>
      </div>
    </section>
  );
}
