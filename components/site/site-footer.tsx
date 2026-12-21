import { ArrowUpIcon, ArrowUpRightIcon, EnvelopeSimpleIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { serviceGroups } from "@/lib/services";
import { contact, navigation, quoteLabel, routes, siteName } from "@/lib/site";
import { BrandLink } from "./brand-link";
import { FooterYear } from "./footer-year";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <BrandLink />
          <p>Construction, rénovation et installations techniques pour votre maison ou votre local professionnel.</p>
        </div>
        <nav aria-labelledby="footer-trades">
          <h2 id="footer-trades">Nos métiers</h2>
          <ul>
            {serviceGroups.map(({ href, services }) =>
              services.map(({ id, name }) => (
                <li key={id}><Link href={href + "#" + id}>{name}</Link></li>
              )),
            )}
          </ul>
        </nav>
        <nav aria-labelledby="footer-pages">
          <h2 id="footer-pages">Le site</h2>
          <ul>
            <li><Link href={routes.home}>Accueil</Link></li>
            {navigation.map(({ href, title }) => (
              <li key={href}><Link href={href}>{title}</Link></li>
            ))}
            <li><Link href={routes.contact}>{quoteLabel}</Link></li>
          </ul>
        </nav>
        <div className="footer-contact">
          <h2>Nous joindre</h2>
          <a href={contact.phoneHref}>
            <PhoneIcon size={22} aria-hidden /> {contact.phone}
          </a>
          <a href={"mailto:" + contact.email}>
            <EnvelopeSimpleIcon size={22} aria-hidden /> {contact.email}
          </a>
        </div>
      </div>
      <div className="footer-base">
        <div className="shell">
          <span>© <FooterYear /> {siteName}</span>
          <a className="footer-credit" href="https://www.yassinejoundi.com">
            Site réalisé par Yassine Joundi <ArrowUpRightIcon size={18} aria-hidden />
          </a>
          <a href="#haut">Haut de page <ArrowUpIcon size={18} aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}
