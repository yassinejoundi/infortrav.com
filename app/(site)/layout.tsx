import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { StickyWhatsApp } from "@/components/site/sticky-whatsapp";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <SiteHeader />
      <main id="contenu" tabIndex={-1}>{children}</main>
      <SiteFooter />
      <StickyWhatsApp />
    </>
  );
}
