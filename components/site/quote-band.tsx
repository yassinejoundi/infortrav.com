import { PhoneIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import type { ReactNode } from "react";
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
      <div className="quote-band-photo" aria-hidden="true">
        <Image src={image} alt="" fill sizes="(min-width: 56rem) 72vw, 100vw" />
      </div>
      <div className="shell">
        <div className="quote-band-copy">
          <h2 id="closing-quote-title">{title}</h2>
          <p>{summary}</p>
          <div className="quote-band-actions">
            {children}
            <a className="text-action" href={contact.phoneHref}>
              <PhoneIcon size={20} aria-hidden="true" /> Appeler le {contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
