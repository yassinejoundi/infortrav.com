import { PhoneIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { QuoteLink } from "@/components/site/quote-link";
import type { ServiceId } from "@/lib/services";
import { contact } from "@/lib/site";

export function PortfolioClose({ title, service, children }: {
  title: string;
  service?: ServiceId;
  children: ReactNode;
}) {
  return (
    <section className="portfolio-close dark-section" aria-labelledby="portfolio-quote-title">
      <div className="shell" data-service-reveal>
        <div className="portfolio-close-copy">
          <h2 id="portfolio-quote-title">{title}</h2>
          <p>{children}</p>
        </div>
        <div className="portfolio-actions">
          <QuoteLink service={service} />
          <a className="text-action" href={contact.phoneHref}><PhoneIcon size={18} aria-hidden /> Appeler le {contact.phone}</a>
        </div>
      </div>
    </section>
  );
}
