import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { StickyWhatsApp } from "@/components/site/sticky-whatsapp";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const instrumentSans = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: "%s | " + siteName },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={instrumentSans.variable}>
      <body>
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <SiteHeader />
        <main id="contenu" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <StickyWhatsApp />
      </body>
    </html>
  );
}
