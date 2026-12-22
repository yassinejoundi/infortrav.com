"use client";

import { ArrowRightIcon, ArrowUpRightIcon, CaretDownIcon, WhatsappLogoIcon } from "@phosphor-icons/react/ssr";
import { ProjectPhoto } from "@/components/site/project-photo";
import { validateQuoteRequest, type QuoteErrors, type QuoteRequest as Quote } from "@/lib/quote-request";
import { photos } from "@/lib/work";
import { contact } from "@/lib/site";
import { scrollReveal } from "@/lib/scroll-motion";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { buildingServices, technicalServices, type ServiceId } from "@/lib/services";

const services = [...buildingServices, ...technicalServices];
const other = "Autre / à préciser";
const serviceOptions: { id: ServiceId | "other"; name: string }[] = [
  { id: "other", name: other },
  ...services,
];
const examples = {
  construction: "Je souhaite construire une maison de plain-pied de 100 m².",
  renovation: "Je souhaite réaménager un plateau de bureaux et déplacer plusieurs cloisons.",
  finitions: "Je souhaite repeindre les murs et le plafond du séjour.",
  electricite: "Je voudrais ajouter quatre prises dans mon bureau.",
  climatisation: "Je souhaite climatiser deux chambres de 12 m² chacune.",
  other: "Je souhaite rénover un bâtiment professionnel et déplacer plusieurs prises.",
};

function focusAfterRender(id: string) {
  requestAnimationFrame(() => document.getElementById(id)?.focus());
}

function ServiceDropdown({ value, onChange, error }: {
  value: Quote["service"];
  onChange: (value: Quote["service"]) => void;
  error?: string;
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
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "service-error" : undefined}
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

function QuoteSuccessDialog({ open, quote, onClose, onClosed, opener }: {
  open: boolean;
  quote: Quote | null;
  onClose: () => void;
  onClosed: () => void;
  opener: React.RefObject<HTMLButtonElement | null>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const service = quote && services.find(({ id }) => id === quote.service);
  const message = quote && [
    "Bonjour INFOR TRAV, je souhaite obtenir un devis.",
    "",
    "Type de travaux : " + (service?.name ?? other),
    "Ville : " + quote.city,
    "Projet : " + quote.project,
    "",
    "Nom : " + quote.name,
    ...(quote.phone ? ["Téléphone : " + quote.phone] : []),
    ...(quote.email ? ["E-mail : " + quote.email] : []),
  ].join("\n");

  useLayoutEffect(() => {
    if (open && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
      closeButton.current?.focus();
    }
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="quote-success-dialog"
      aria-modal="true"
      aria-labelledby="quote-success-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <AnimatePresence
        initial={false}
        onExitComplete={() => {
          if (!open && dialog.current?.open) {
            dialog.current.close();
            opener.current?.focus();
            onClosed();
          }
        }}
      >
        {open && (
          <motion.div
            className="quote-success-card"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={reduceMotion
              ? { opacity: 1, transition: { duration: 0.15, ease: "easeOut" } }
              : { opacity: 1, y: 0, scale: 1, transition: { duration: 0.38, ease: "easeOut" } }}
            exit={reduceMotion
              ? { opacity: 0, transition: { duration: 0.15, ease: "easeOut" } }
              : { opacity: 0, y: -12, scale: 0.99, transition: { duration: 0.15, ease: "easeOut" } }}
          >
            <div className="quote-success-media">
              <ProjectPhoto photo={photos.quoteConfirmation} sizes="(max-width: 32rem) 92vw, 28rem" />
              <span className="quote-success-label">Illustration</span>
            </div>
            <div className="quote-success-copy">
              <p className="trade-label">Demande envoyée</p>
              <h2 id="quote-success-title">Merci pour votre demande de devis.</h2>
              <p>Votre demande a bien été reçue. Nous vous répondrons dans les meilleurs délais.</p>
              {message && (
                <div className="quote-success-actions">
                  <a
                    className="quote-whatsapp-action"
                    href={contact.whatsapp + "?text=" + encodeURIComponent(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-describedby="quote-whatsapp-note"
                  >
                    <WhatsappLogoIcon size={24} aria-hidden />
                    <span>Continuer dans WhatsApp</span>
                    <ArrowUpRightIcon size={18} aria-hidden />
                  </a>
                  <p id="quote-whatsapp-note">Un message préparé s’ouvrira dans un nouvel onglet. Vous pourrez le relire avant l’envoi.</p>
                </div>
              )}
              <button ref={closeButton} className="text-action quote-success-dismiss" type="button" onClick={onClose}>Fermer</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}

export function QuoteRequest({ initialService }: { initialService?: ServiceId }) {
  const emptyQuote: Quote = {
    service: initialService ?? "other", city: "", project: "", name: "", phone: "", email: "",
  };
  const [quote, setQuote] = useState<Quote>(emptyQuote);
  const [attempted, setAttempted] = useState(false);
  const [serverErrors, setServerErrors] = useState<QuoteErrors>({});
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState("");
  const [complete, setComplete] = useState(false);
  const [submittedQuote, setSubmittedQuote] = useState<Quote | null>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const errors = attempted ? { ...validateQuoteRequest(quote).errors, ...serverErrors } : serverErrors;

  function field(key: Exclude<keyof Quote, "service">) {
    const isContactMethod = key === "phone" || key === "email";
    const describedBy = [
      isContactMethod ? "contact-details-hint" : undefined,
      errors[key] ? key + "-error" : undefined,
    ].filter(Boolean).join(" ");
    return {
      id: key, name: key, required: !isContactMethod, value: quote[key],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = event.currentTarget.value;
        setQuote((current) => ({ ...current, [key]: value }));
        setServerErrors((current) => {
          const next = { ...current };
          delete next[key];
          return next;
        });
        setFailure("");
      },
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": describedBy || undefined,
    };
  }

  function error(key: keyof Quote) {
    return errors[key] && <span className="quote-error" id={key + "-error"}>{errors[key]}</span>;
  }

  return (
    <>
      <motion.form className="quote-form" noValidate method="post" aria-busy={pending} onSubmit={async (event) => {
        event.preventDefault();
        setAttempted(true);
        setServerErrors({});
        setFailure("");
        const submission = validateQuoteRequest(quote);
        const invalid = submission.errors;
        const first = Object.keys(invalid)[0];
        if (first) return focusAfterRender(first);

        setPending(true);
        try {
          const response = await fetch("/api/quote-requests", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(submission.quote),
          });
          const result = await response.json() as { message?: string; errors?: QuoteErrors };
          if (!response.ok) {
            setServerErrors(result.errors ?? {});
            setFailure(result.message ?? "Votre demande n’a pas pu être envoyée. Réessayez.");
            const firstServerError = Object.keys(result.errors ?? {})[0];
            if (firstServerError) focusAfterRender(firstServerError);
            return;
          }
          setSubmittedQuote(submission.quote);
          setQuote(emptyQuote);
          setAttempted(false);
          setServerErrors({});
          setComplete(true);
        } catch {
          setFailure("Votre demande n’a pas pu être envoyée. Vérifiez votre connexion puis réessayez.");
        } finally {
          setPending(false);
        }
      }}>
        <div className="quote-contact-fields quote-wide">
          <div className="quote-contact-row">
            <motion.div {...scrollReveal("left", "text")}>
              <label htmlFor="name">Votre nom</label>
              <input {...field("name")} autoComplete="name" maxLength={80} />
              {error("name")}
            </motion.div>
            <motion.div {...scrollReveal("right", "text", 0.08)}>
              <label htmlFor="phone">Téléphone ou WhatsApp</label>
              <input
                {...field("phone")}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="06 61 78 50 89"
                maxLength={24}
              />
              {error("phone")}
            </motion.div>
          </div>
          <motion.p className="quote-contact-hint" id="contact-details-hint" {...scrollReveal("left", "text", 0.12)}>
            Indiquez un numéro valide ou une adresse e-mail pour être recontacté.
          </motion.p>
          <motion.div {...scrollReveal("right", "text", 0.16)}>
            <label htmlFor="email">Adresse e-mail (facultatif)</label>
            <input
              {...field("email")}
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={120}
            />
            {error("email")}
          </motion.div>
        </div>
        <motion.div {...scrollReveal("left", "text", 0.22)}>
          <label id="service-label" htmlFor="service">Type de travaux</label>
          <ServiceDropdown
            value={quote.service}
            error={errors.service}
            onChange={(service) => {
              setQuote((current) => ({ ...current, service }));
              setServerErrors((current) => ({ ...current, service: undefined }));
            }}
          />
          {error("service")}
        </motion.div>
        <motion.div {...scrollReveal("right", "text", 0.28)}>
          <label htmlFor="city">Ville</label>
          <input {...field("city")} placeholder="Ex. Sidi Kacem" maxLength={70} />
          {error("city")}
        </motion.div>
        <motion.div className="quote-wide" {...scrollReveal("left", "text", 0.34)}>
          <label htmlFor="project">Votre projet</label>
          <textarea {...field("project")} rows={4} maxLength={800} placeholder={examples[quote.service]} />
          {error("project")}
        </motion.div>
        <motion.div className="quote-wide quote-next" {...scrollReveal("right", "text", 0.4)}>
          <div>
            <button ref={submitButton} className="action" type="submit" disabled={pending}>
              {pending ? "Envoi de votre demande…" : "Envoyer ma demande"}
              {!pending && <ArrowRightIcon size={20} aria-hidden />}
            </button>
            <p>Vos coordonnées servent à répondre à votre demande de devis.</p>
            {failure && <p className="quote-submit-error" role="alert">{failure}</p>}
          </div>
        </motion.div>
      </motion.form>
      <QuoteSuccessDialog
        open={complete}
        quote={submittedQuote}
        onClose={() => setComplete(false)}
        onClosed={() => setSubmittedQuote(null)}
        opener={submitButton}
      />
    </>
  );
}
