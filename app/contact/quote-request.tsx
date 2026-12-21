"use client";

import { ArrowRightIcon, ArrowUpRightIcon, CaretDownIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { buildingServices, technicalServices, type ServiceId } from "@/lib/services";
import { contact, quoteLabel } from "@/lib/site";

const services = [...buildingServices, ...technicalServices];
const other = "Autre / à préciser";
const serviceOptions: { id: ServiceId | "other"; name: string }[] = [
  { id: "other", name: other },
  ...services,
];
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

function ServiceDropdown({ value, onChange }: {
  value: Quote["service"];
  onChange: (value: Quote["service"]) => void;
}) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const typeahead = useRef("");
  const typeaheadTimer = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const selectedIndex = serviceOptions.findIndex(({ id: option }) => option === value);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(selectedIndex);

  useEffect(() => () => {
    if (typeaheadTimer.current !== null) window.clearTimeout(typeaheadTimer.current);
  }, []);

  useEffect(() => {
    if (open) {
      document.getElementById(`${id}-option-${activeIndex}`)?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, id, open]);

  const menuVariants: Variants = reduceMotion
    ? {
        open: { opacity: 1, transition: { duration: 0.15, ease: "easeOut" } },
        closed: { opacity: 0, transition: { duration: 0.15, ease: "easeOut" } },
      }
    : {
        open: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.25, ease: "easeOut" } },
        closed: { opacity: 0, y: -8, scale: 0.99, transition: { duration: 0.15, ease: "easeOut" } },
      };

  function choose(index: number) {
    onChange(serviceOptions[index].id);
    setOpen(false);
    trigger.current?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setActiveIndex(selectedIndex);
        setOpen(true);
        return;
      }
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => (index + direction + serviceOptions.length) % serviceOptions.length);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActiveIndex(event.key === "Home" ? 0 : serviceOptions.length - 1);
      setOpen(true);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) choose(activeIndex);
      else {
        setActiveIndex(selectedIndex);
        setOpen(true);
      }
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    } else if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
      const query = (typeahead.current + event.key).toLocaleLowerCase("fr");
      typeahead.current = query;
      const match = serviceOptions.findIndex(({ name }) => name.toLocaleLowerCase("fr").startsWith(query));
      if (match >= 0) {
        setActiveIndex(match);
        setOpen(true);
      }
      if (typeaheadTimer.current !== null) window.clearTimeout(typeaheadTimer.current);
      typeaheadTimer.current = window.setTimeout(() => { typeahead.current = ""; }, 600);
    }
  }

  return (
    <div className="quote-select" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
    }}>
      <button
        ref={trigger}
        className="quote-select-trigger"
        id="service"
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-activedescendant={open ? `${id}-option-${activeIndex}` : undefined}
        onClick={() => {
          setActiveIndex(selectedIndex);
          setOpen((value) => !value);
        }}
        onKeyDown={handleKeyDown}
      >
        <span>{serviceOptions[selectedIndex]?.name ?? other}</span>
        <motion.span
          className="quote-select-arrow"
          aria-hidden="true"
          animate={{ rotate: open ? 180 : 0 }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", duration: 0.3, bounce: 0 }}
        >
          <CaretDownIcon size={20} aria-hidden />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            className="quote-select-menu"
            id={id}
            role="listbox"
            aria-labelledby="service-label"
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
          >
            {serviceOptions.map(({ id: option, name }, index) => (
              <li
                className="quote-select-option"
                id={`${id}-option-${index}`}
                key={option}
                role="option"
                aria-selected={value === option}
                data-active={activeIndex === index}
                onMouseMove={() => setActiveIndex(index)}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => choose(index)}
              >
                <span>{name}</span>
                {value === option && <span aria-hidden="true">✓</span>}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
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
        <label id="service-label" htmlFor="service">Type de travaux</label>
        <ServiceDropdown
          value={quote.service}
          onChange={(service) => setQuote({ ...quote, service })}
        />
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
