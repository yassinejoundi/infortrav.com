import { buildingServices, technicalServices, type ServiceId } from "./services";

export type QuoteRequest = {
  service: ServiceId | "other";
  city: string;
  project: string;
  name: string;
  phone: string;
  email: string;
};

export type QuoteField = keyof QuoteRequest;
export type QuoteErrors = Partial<Record<QuoteField, string>>;

const serviceIds = new Set<string>([
  "other",
  ...buildingServices.map(({ id }) => id),
  ...technicalServices.map(({ id }) => id),
]);

function validPhone(value: string) {
  const normalized = value.trim().replace(/[\s().-]/g, "");
  return /^(?:\+[1-9]\d{7,14}|0[1-9]\d{7,9})$/.test(normalized);
}

export function validateQuoteRequest(input: unknown) {
  const fields = input && typeof input === "object" && !Array.isArray(input)
    ? input as Record<string, unknown>
    : {};
  const text = (key: QuoteField) => typeof fields[key] === "string" ? fields[key].trim() : "";
  const selectedService = typeof fields.service === "string" ? fields.service : "";
  const quote: QuoteRequest = {
    service: serviceIds.has(selectedService) ? selectedService as QuoteRequest["service"] : "other",
    city: text("city"),
    project: text("project"),
    name: text("name"),
    phone: text("phone"),
    email: text("email"),
  };
  const errors: QuoteErrors = {};

  if (!serviceIds.has(selectedService)) errors.service = "Choisissez un type de travaux.";
  if (!quote.name) errors.name = "Indiquez votre nom.";
  else if (quote.name.length > 80) errors.name = "Utilisez 80 caractères ou moins.";

  if (!quote.phone && !quote.email) errors.phone = "Indiquez un numéro de téléphone ou une adresse e-mail.";
  else if (quote.phone && (quote.phone.length > 24 || !validPhone(quote.phone))) {
    errors.phone = "Vérifiez le format, par exemple 06 61 78 50 89.";
  }
  if (quote.email && (quote.email.length > 120 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(quote.email))) {
    errors.email = "Indiquez une adresse e-mail valide.";
  }
  if (!quote.city) errors.city = "Indiquez la ville du chantier.";
  else if (quote.city.length > 70) errors.city = "Utilisez 70 caractères ou moins.";
  if (!quote.project) errors.project = "Décrivez les travaux souhaités en quelques mots.";
  else if (quote.project.length > 800) errors.project = "Utilisez 800 caractères ou moins.";

  return { quote, errors };
}
