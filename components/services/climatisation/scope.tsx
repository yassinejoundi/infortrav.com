import { coolingWork, photos } from "@/lib/work";
import { DetailScope } from "../detail-scope";

export function CoolingScope() {
  return (
    <DetailScope
      title="Les espaces à climatiser"
      items={[
        { label: "La surface des pièces", text: "Indiquez la surface de chaque pièce et son usage, par exemple chambre, bureau ou espace d’accueil." },
        { label: "L’exposition au soleil", text: "Signalez les grandes baies vitrées et les pièces qui chauffent le plus dans la journée." },
        { label: "Les équipements en place", text: "Précisez si des unités sont déjà installées et ce que vous souhaitez conserver ou remplacer." },
      ]}
      photo={photos.indoor}
      example={{ id: coolingWork.id, label: "Voir les unités en toiture" }}
    />
  );
}
