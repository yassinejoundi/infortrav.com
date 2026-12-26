const media = "/medias/";

export const photos = {
  technicalHero: {
    src: media + "electricite-climatisation-hero.webp",
    alt: "Illustration d’unités extérieures de climatisation fixées sur une façade",
  },
  villa: {
    src: media + "illustration-villa.webp",
    alt: "Illustration d’une villa en construction avec murs en brique et dalles en béton",
  },
  illustration: {
    src: media + "illustration-construction.webp",
    alt: "Illustration montrant un immeuble en brique et béton sous une grue",
  },
  hero: {
    src: media + "facade-en-chantier.webp",
    alt: "Échafaudage devant une façade de plusieurs étages en brique et béton",
    caption: "Façade en cours de construction",
  },
  building: {
    src: media + "immeuble.webp",
    alt: "Vue d’angle sur les murs de brique et les balcons d’un immeuble en chantier",
    caption: "Murs et balcons en cours de construction",
  },
  foundations: {
    src: media + "fondations.webp",
    alt: "Armatures métalliques alignées dans une tranchée de fondation",
    caption: "Ferraillage des fondations",
  },
  terrace: {
    src: media + "terrasse.webp",
    alt: "Stores blancs déployés au-dessus du salon et de la table de jardin",
  },
  staircase: {
    src: media + "sous-escalier.webp",
    alt: "Ouvrier équipé d’une ponceuse sous la volée d’un escalier extérieur",
    caption: "Préparation de la surface sous un escalier",
  },
  finish: {
    src: media + "detail-store.webp",
    alt: "Toile et bras d’un store vus depuis la terrasse",
    caption: "Détail d’un store de terrasse",
  },
  frame: {
    src: media + "ossature.webp",
    alt: "Poutres métalliques blanches au-dessus du chantier",
    caption: "Ossature métallique avant la pose de la couverture",
  },
  duct: {
    src: media + "gaine-atelier.webp",
    alt: "Gaine cylindrique et grille suspendues sous la charpente métallique",
    caption: "Gaine en hauteur dans un atelier",
  },
  exteriorDuct: {
    src: media + "gaine-exterieure.webp",
    alt: "Conduit coudé en tôle au-dessus d’une porte, avec une échelle contre le mur",
    caption: "Pose d’un conduit en façade",
  },
  atelier: {
    src: media + "atelier.webp",
    alt: "Intérieur d’un atelier avec charpente bleue, conduits et machines",
  },
  workshop: {
    src: media + "batiment-professionnel.webp",
    alt: "Équipements en hauteur le long du mur extérieur d’un bâtiment industriel",
    caption: "Équipements fixés sur la façade d’un bâtiment industriel",
  },
  cables: {
    src: media + "cables-armoire.webp",
    alt: "Câbles noirs au-dessus d’une armoire électrique, derrière une échelle",
  },
  cabinet: {
    src: media + "armoire.webp",
    alt: "Câbles raccordés aux barres de cuivre dans une armoire électrique ouverte",
    caption: "Raccordements dans une armoire électrique",
  },
  indoor: {
    src: media + "climatisation-interieure.webp",
    alt: "Unité intérieure carrée avec raccords apparents sous le plafond",
    caption: "Unité de climatisation au plafond",
  },
  corner: {
    src: media + "angle-facade.webp",
    alt: "Panneaux rouges et gris au-dessus des vitrines et sur l’angle du bâtiment",
  },
  facade: {
    src: media + "facade-en-pose.webp",
    alt: "Ossature de façade et premiers panneaux rouges et gris en cours de pose",
    caption: "Habillage de façade en cours de pose",
  },
  outdoor: {
    src: media + "climatisation-exterieure.webp",
    alt: "Unités extérieures de climatisation alignées sur un toit",
    caption: "Unités de climatisation en toiture",
  },
  coolingInterior: {
    src: media + "climatisation-cassette-interieur.webp",
    alt: "Cassette de climatisation intégrée à un plafond clair, près d’une grille linéaire",
    caption: "Cassette de climatisation en plafond",
    local: true,
  },
  coolingRoof: {
    src: media + "climatisation-unites-toiture.webp",
    alt: "Unités extérieures de climatisation alignées le long d’une toiture",
    caption: "Unités extérieures en toiture",
    local: true,
  },
  storefront: {
    src: media + "devanture.webp",
    alt: "Enseigne noire et orange d’INFOR TRAV au-dessus de l’entrée",
    caption: "Devanture d’INFOR TRAV",
  },
  contactHero: {
    src: media + "contact-brand-background.webp",
    alt: "Illustration d’un plan et d’outils de mesure posés dans un intérieur en chantier",
  },
  quoteConfirmation: {
    src: media + "quote-confirmation.webp",
    alt: "Illustration de deux ouvriers consultant un plan dans un intérieur en rénovation",
  },
};

export const foundationsWork = {
  id: "fondations",
  photo: photos.foundations,
  trade: "Construction",
} as const;

export const facadeWork = {
  id: "habillage-facade",
  photo: photos.facade,
  trade: "Travaux de finition",
} as const;

export const cabinetWork = {
  id: "armoire-electrique",
  photo: photos.cabinet,
  trade: "Électricité",
} as const;

export const coolingWork = {
  id: "climatisation-toiture",
  photo: photos.coolingRoof,
  trade: "Climatisation",
} as const;

export const selectedWork = [facadeWork, coolingWork] as const;
export const projects = [foundationsWork, ...selectedWork, cabinetWork] as const;
