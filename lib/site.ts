export const siteName = "INFOR TRAV";
export const siteUrl = "https://infortrav.com";
export const quoteLabel = "Demander un devis";

export const routes = {
  home: "/",
  services: "/services",
  building: "/construction-renovation",
  technical: "/electricite-climatisation",
  work: "/realisations",
  about: "/a-propos",
  contact: "/contact",
} as const;

export const navigation = [
  { href: routes.services, title: "Services" },
  { href: routes.building, title: "Construction et rénovation" },
  { href: routes.technical, title: "Électricité et climatisation" },
  { href: routes.work, title: "Réalisations" },
  { href: routes.about, title: "À propos" },
] as const;

export const contact = {
  street: "N°30 Lot El Amal",
  city: "Sidi Ameur El Hadi",
  province: "Sidi Kacem",
  phone: "06 61 78 50 89",
  phoneHref: "tel:+212661785089",
  whatsapp: "https://wa.me/212661785089",
  email: "taouilahmed@libero.it",
};
