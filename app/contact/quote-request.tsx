"use client";

import { ArrowRightIcon, ArrowUpRightIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import { buildingServices, technicalServices, type ServiceId } from "@/lib/services";
import { contact, quoteLabel } from "@/lib/site";

const services = [...buildingServices, ...technicalServices];
const other = "Autre / à préciser";
const examples = {
  construction: "Je souhaite construire une maison de plain-pied de 100 m².",
  renovation: "Je voudrais refaire le sol de ma cuisine en gardant les meubles.",
  finitions: "Je souhaite repeindre les murs et le plafond du séjour.",
  electricite: "Je voudrais ajouter quatre prises dans mon bureau.",
  climatisation: "Je souhaite climatiser deux chambres de 12 m² chacune.",
  other: "Je voudrais rénover une cuisine de 15 m² et déplacer deux prises.",
};

type Quote = {
  service: ServiceId | "other";
  city: string;
  project: string;
  name: string;
  replyTo: string;
};

function validate(quote: Quote) {
  const errors: Partial<Record<keyof Quote, string>> = {};
  if (!quote.city.trim()) errors.city = "Indiquez la ville du chantier.";
  if (!quote.project.trim()) errors.project = "Décrivez les travaux souhaités en quelques mots.";
  if (!quote.name.trim()) errors.name = "Indiquez votre nom.";
  const reply = quote.replyTo.trim();
  const email = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(reply);
  const phone = /^\+?[\d(). -]+$/.test(reply) && /^\d{7,15}$/.test(reply.replace(/\D/g, ""));
  if (!email && !phone) {
    errors.replyTo = "Indiquez un numéro de téléphone ou une adresse e-mail valide.";
  }
  return errors;
}

function focusAfterRender(id: string) {
  requestAnimationFrame(() => document.getElementById(id)?.focus());
}

export function QuoteRequest({ initialService }: { initialService?: ServiceId }) {
  const [quote, setQuote] = useState<Quote>({
    service: initialService ?? "other", city: "", project: "", name: "", replyTo: "",
  });
  const [attempted, setAttempted] = useState(false);
  const [review, setReview] = useState(false);
  const errors = attempted ? validate(quote) : {};

  function field(key: Exclude<keyof Quote, "service">) {
    return {
      id: key, name: key, required: true, value: quote[key],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setQuote({ ...quote, [key]: event.target.value }),
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? key + "-error" : undefined,
    };
  }

  function error(key: keyof Quote) {
    return errors[key] && <span className="quote-error" id={key + "-error"}>{errors[key]}</span>;
  }

  if (review) {
    const service = services.find(({ id }) => id === quote.service);
    const subject = service ? quoteLabel + " – " + service.name : quoteLabel;
    const message = [
      "Bonjour INFOR TRAV, je souhaite obtenir un devis.",
      "",
      "Type de travaux : " + (service?.name ?? other),
      "Ville : " + quote.city.trim(),
      "Projet : " + quote.project.trim(),
      "",
      quote.name.trim(),
      quote.replyTo.trim(),
    ].join("\n");
    const body = encodeURIComponent(message);

    return (
      <section className="quote-review">
        <h2 id="review" tabIndex={-1}>Votre demande de devis</h2>
        <p className="quote-message">{message}</p>
        <button type="button" className="text-action" onClick={() => {
          setReview(false);
          focusAfterRender("service");
        }}>Modifier ma demande</button>
        <p>Rien n’a encore été envoyé. Envoyez votre demande dans WhatsApp ou dans votre messagerie.</p>
        <div>
          <a className="action" href={contact.whatsapp + "?text=" + body} target="_blank" rel="noopener noreferrer">
            <WhatsappLogoIcon size={23} aria-hidden /> Ouvrir WhatsApp <ArrowUpRightIcon size={18} aria-hidden />
          </a>
          <a className="text-action" href={"mailto:" + contact.email + "?subject=" + encodeURIComponent(subject) + "&body=" + body}>
            Écrire par e-mail
          </a>
        </div>
      </section>
    );
  }

  return (
    <form className="quote-form" noValidate method="post" onSubmit={(event) => {
      event.preventDefault();
      setAttempted(true);
      const first = Object.keys(validate(quote))[0];
      if (first) return focusAfterRender(first);
      setReview(true);
      focusAfterRender("review");
    }}>
      <div>
        <label htmlFor="service">Type de travaux</label>
        <select id="service" name="service" value={quote.service}
          onChange={(event) => setQuote({ ...quote, service: event.target.value as Quote["service"] })}>
          <option value="other">{other}</option>
          {services.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="city">Ville</label>
        <input {...field("city")} placeholder="Ex. Sidi Kacem" maxLength={70} />
        {error("city")}
      </div>
      <div className="quote-wide">
        <label htmlFor="project">Votre projet</label>
        <textarea {...field("project")} rows={4} maxLength={800} placeholder={examples[quote.service]} />
        {error("project")}
      </div>
      <div>
        <label htmlFor="name">Votre nom</label>
        <input {...field("name")} autoComplete="name" maxLength={80} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="replyTo">Téléphone ou e-mail</label>
        <input {...field("replyTo")} autoCapitalize="none" spellCheck={false} maxLength={120} />
        {error("replyTo")}
      </div>
      <div className="quote-wide quote-next">
        <button className="action" type="submit">Vérifier ma demande <ArrowRightIcon size={20} aria-hidden /></button>
        <p>Vous pourrez ensuite l’envoyer par WhatsApp ou par e-mail.</p>
      </div>
    </form>
  );
}
