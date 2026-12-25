import { foundationsWork, photos } from "@/lib/work";
import { DetailScope } from "../detail-scope";

export function ConstructionScope() {
  return (
    <DetailScope
      title="Ce qui définit votre chantier"
      items={[
        { label: "Le bâtiment prévu", text: "Indiquez l’usage du bâtiment, sa surface et le nombre de niveaux envisagé." },
        { label: "L’avancement du projet", text: "Précisez si vous disposez déjà de plans et si des travaux ont commencé." },
        { label: "Les travaux à chiffrer", text: "Dites quelles étapes vous souhaitez confier à INFOR TRAV." },
      ]}
      photo={photos.foundations}
      example={{ id: foundationsWork.id, label: "Voir le chantier des fondations" }}
    />
  );
}
