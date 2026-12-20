import { EnvelopeSimpleIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { Suspense } from "react";
import { buildingServices, technicalServices } from "@/lib/services";
import { contact, quoteLabel, routes } from "@/lib/site";

const description = "Contactez INFOR TRAV par téléphone ou par e-mail pour présenter votre projet et demander un devis.";

export const metadata: Metadata = {
  title: quoteLabel,
  description,
  alternates: { canonical: routes.contact },
};

function EmailDraft({ serviceName }: { serviceName?: string }) {
  const subject = serviceName ? quoteLabel + " – " + serviceName : quoteLabel;

  return (
    <>
      <a className="text-action" href={"mailto:" + contact.email + "?subject=" + encodeURIComponent(subject)}>
        <EnvelopeSimpleIcon size={20} aria-hidden="true" /> Écrire par e-mail
      </a>
      <p>{contact.email}</p>
      {serviceName && <p>Votre devis concerne « {serviceName} ».</p>}
    </>
  );
}

async function ServiceEmailDraft({ searchParams }: Pick<PageProps<"/contact">, "searchParams">) {
  const { service } = await searchParams;
  const selected = [...buildingServices, ...technicalServices].find(({ id }) => id === service);

  return <EmailDraft serviceName={selected?.name} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <article className="shell destination">
      <header className="destination-intro">
        <h1>{quoteLabel}</h1>
        <p>Indiquez le type de travaux, la ville et décrivez brièvement votre projet.</p>
      </header>
      <div className="destination-row">
        <section>
          <h2>Par téléphone</h2>
          <a className="text-action" href={contact.phoneHref}>
            <PhoneIcon size={20} aria-hidden="true" /> Appeler INFOR TRAV
          </a>
          <p>{contact.phone}</p>
        </section>
        <section>
          <h2>Par e-mail</h2>
          <Suspense fallback={<EmailDraft />}>
            <ServiceEmailDraft searchParams={searchParams} />
          </Suspense>
        </section>
      </div>
    </article>
  );
}
