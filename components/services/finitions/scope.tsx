import { facadeWork, photos } from "@/lib/work";
import { DetailScope } from "../detail-scope";

export function FinishesScope() {
  return (
    <DetailScope
      title="Du support au rendu souhaité"
      items={[
        { label: "Les surfaces concernées", text: "Précisez si les travaux touchent les murs intérieurs, la façade ou une autre surface." },
        { label: "L’état du support", text: "Décrivez la surface actuelle et les zones qui demandent une reprise." },
        { label: "L’aspect recherché", text: "Indiquez le rendu attendu. Préparez une photo de référence si vous en avez une." },
      ]}
      photo={photos.facade}
      example={{ id: facadeWork.id, label: "Voir la pose des panneaux de façade" }}
    />
  );
}
