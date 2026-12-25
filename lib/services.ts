import { routes } from "./site";

export const buildingServices = [
  {
    id: "construction",
    name: "Construction",
    description: "Pour une construction neuve, précisez la surface, le nombre de niveaux et l’avancement du chantier. Indiquez aussi les travaux prévus.",
  },
  {
    id: "renovation",
    name: "Rénovation",
    description: "Pour rénover un bâtiment ou réaménager des locaux, indiquez ce qui reste en place, les surfaces à reprendre et les aménagements à modifier.",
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
    description: "Vous souhaitez climatiser un logement ou plusieurs bureaux ? Indiquez la surface de chaque espace, son exposition au soleil et les équipements déjà en place.",
  },
] as const;

export const serviceGroups = [
  { title: "Construction et rénovation", href: routes.building, services: buildingServices },
  { title: "Électricité et climatisation", href: routes.technical, services: technicalServices },
] as const;

export type ServiceId = (typeof serviceGroups)[number]["services"][number]["id"];

export const services = [...buildingServices, ...technicalServices];

export function serviceHref(id: ServiceId) {
  return `${routes.services}/${id}`;
}
