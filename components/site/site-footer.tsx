import { EnvelopeSimpleIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { contact, navigation, quoteLabel, routes } from "@/lib/site";
import { BrandLink } from "./brand-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <BrandLink />
          <p>Construction, rénovation et installations du bâtiment.</p>
        </div>
        <nav aria-label="Navigation de pied de page">
          <h2>Explorer</h2>
          <ul>
            <li><Link href={routes.home}>Accueil</Link></li>
            {navigation.map(({ href, title }) => (
              <li key={href}><Link href={href}>{title}</Link></li>
            ))}
            <li><Link href={routes.contact}>{quoteLabel}</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Nous joindre</h2>
          <ul>
            <li>
              <a href={contact.phoneHref}>
                <PhoneIcon size={19} aria-hidden="true" /> {contact.phone}
              </a>
            </li>
            <li>
              <a href={"mailto:" + contact.email}>
                <EnvelopeSimpleIcon size={19} aria-hidden="true" /> {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
