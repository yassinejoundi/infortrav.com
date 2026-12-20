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
    description: "Pour remettre une pièce en état ou changer son usage, commencez par décrire ce que vous voulez garder. Précisez ensuite les surfaces à reprendre et les aménagements à modifier.",
  },
  {
    id: "finitions",
    name: "Travaux de finition",
    description: "À l’intérieur comme en façade, les finitions dépendent du support et de l’aspect recherché. Indiquez les surfaces concernées, leur état et le rendu que vous souhaitez.",
  },
] as const;

export const technicalServices = [
  {
    id: "electricite",
    name: "Électricité",
    description: "INFOR TRAV réalise les installations électriques de votre logement ou de votre local professionnel. Pour préparer les travaux, indiquez où vous souhaitez placer les prises, les éclairages et les appareils à alimenter.",
  },
  {
    id: "climatisation",
    name: "Climatisation",
    description: "Vous souhaitez climatiser une chambre, un séjour ou plusieurs bureaux ? Indiquez la surface de chaque pièce, son exposition au soleil et les équipements déjà en place.",
  },
] as const;

export const serviceGroups = [
  { title: "Construction et rénovation", href: routes.building, services: buildingServices },
  { title: "Électricité et climatisation", href: routes.technical, services: technicalServices },
] as const;

export type ServiceId = (typeof serviceGroups)[number]["services"][number]["id"];
