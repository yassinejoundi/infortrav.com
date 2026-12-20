import { routes } from "./site";

export const buildingServices = [
  {
    id: "construction",
    name: "Construction",
    description: "Vous préparez une construction neuve ou le chantier a déjà commencé ? Indiquez la surface prévue, le nombre de niveaux et les travaux qu’il reste à réaliser.",
  },
  {
    id: "renovation",
    name: "Rénovation",
    description: "Vous souhaitez remettre en état un espace ou l’adapter à un nouvel usage ? Décrivez ce que vous voulez conserver et ce qui doit changer.",
  },
  {
    id: "finitions",
    name: "Travaux de finition",
    description: "Vous cherchez à terminer un chantier ou à reprendre des finitions existantes ? Précisez les surfaces concernées et l’aspect que vous souhaitez obtenir.",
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

export type ServiceId = (typeof serviceGroups)[number]["services"][number]["id"];
