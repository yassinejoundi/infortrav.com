import { routes } from "./site";

export const buildingServices = [
  {
    id: "construction",
    name: "Construction",
    description: "Construire un bâtiment à partir de votre projet.",
  },
  {
    id: "renovation",
    name: "Rénovation",
    description: "Réaménager un bâtiment existant selon vos besoins.",
  },
  {
    id: "finitions",
    name: "Travaux de finition",
    description: "Soigner les surfaces et les détails visibles de vos espaces.",
  },
] as const;

export const technicalServices = [
  {
    id: "electricite",
    name: "Électricité",
    description: "Prévoir vos installations électriques lors d’une construction ou d’une rénovation.",
  },
  {
    id: "climatisation",
    name: "Climatisation",
    description: "Prévoir une installation de climatisation adaptée aux pièces à équiper.",
  },
] as const;

export const serviceGroups = [
  { title: "Construction et rénovation", href: routes.building, services: buildingServices },
  { title: "Électricité et climatisation", href: routes.technical, services: technicalServices },
] as const;
