"use client";

import { PhoneIcon } from "@phosphor-icons/react/ssr";
import { CldImage } from "next-cloudinary";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cloudinaryConfig, cloudinaryPublicId } from "@/lib/cloudinary";
import { scrollReveal } from "@/lib/scroll-motion";
import { contact } from "@/lib/site";
import { QuoteLink } from "./quote-link";
import "./quote-band.css";

export function QuoteBand({ title, summary, image, children = <QuoteLink /> }: {
  title: string;
  summary: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section className="quote-band" aria-labelledby="closing-quote-title">
      <motion.div className="quote-band-photo" aria-hidden="true" {...scrollReveal("left", "media")}>
        <CldImage config={cloudinaryConfig} src={cloudinaryPublicId(image)} alt="" fill sizes="(min-width: 56rem) 72vw, 100vw" />
      </motion.div>
      <div className="shell">
        <div className="quote-band-copy">
          <motion.h2 id="closing-quote-title" {...scrollReveal("left")}>{title}</motion.h2>
          <motion.p {...scrollReveal("left", "text", 0.1)}>{summary}</motion.p>
          <div className="quote-band-actions">
            <motion.div {...scrollReveal("left", "text", 0.2)}>{children}</motion.div>
            <motion.a className="text-action" href={contact.phoneHref} {...scrollReveal("right", "text", 0.25)}>
              <PhoneIcon size={20} aria-hidden="true" /> Appeler le {contact.phone}
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
