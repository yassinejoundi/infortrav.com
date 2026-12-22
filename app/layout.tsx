import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { MotionConfig } from "motion/react";
import { preconnect } from "react-dom";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { StickyWhatsApp } from "@/components/site/sticky-whatsapp";
import { siteName, siteUrl } from "@/lib/site";
import { cloudinaryImageUrl } from "@/lib/cloudinary";
import "./globals.css";
import "./motion.css";

const instrumentSans = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: "%s | " + siteName },
  icons: { icon: cloudinaryImageUrl("/app/icon.png", 64, "png") },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  preconnect("https://res.cloudinary.com", { crossOrigin: "anonymous" });

  return (
    <html lang="fr" className={instrumentSans.variable} suppressHydrationWarning>
      <body>
        <Script id="motion-ready" strategy="beforeInteractive">
          {`document.documentElement.classList.add("motion-ready");`}
        </Script>
        <MotionConfig reducedMotion="user">
          <a className="skip-link" href="#contenu">Aller au contenu</a>
          <SiteHeader />
          <main id="contenu" tabIndex={-1}>{children}</main>
          <SiteFooter />
          <StickyWhatsApp />
        </MotionConfig>
      </body>
    </html>
  );
}
