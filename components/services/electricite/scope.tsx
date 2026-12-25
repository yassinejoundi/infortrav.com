import { cabinetWork, photos } from "@/lib/work";
import { DetailScope } from "../detail-scope";

export function ElectricityScope() {
  return (
    <DetailScope
      title="Les besoins pièce par pièce"
      items={[
        { label: "Les prises et les éclairages", text: "Repérez les emplacements utiles d’après l’usage et l’aménagement des pièces." },
        { label: "Les appareils à alimenter", text: "Listez les appareils et équipements fixes que vous prévoyez d’utiliser." },
        { label: "L’installation existante", text: "En rénovation, indiquez ce que vous souhaitez conserver et les zones à modifier." },
      ]}
      photo={{ ...photos.cables, caption: "Arrivée des câbles au-dessus de l’armoire électrique" }}
      example={{ id: cabinetWork.id, label: "Voir l’armoire électrique" }}
    />
  );
}
