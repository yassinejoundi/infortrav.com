import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { MotionConfig } from "motion/react";
import { preconnect } from "react-dom";
import type { ReactNode } from "react";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  preconnect("https://res.cloudinary.com", { crossOrigin: "anonymous" });

  return (
    <html lang="fr" className={instrumentSans.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Script id="motion-ready" strategy="beforeInteractive">
          {`document.documentElement.classList.add("motion-ready");`}
        </Script>
        <MotionConfig reducedMotion="user">
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
