import { DetailScope } from "../detail-scope";

export function RenovationScope() {
  return (
    <DetailScope
      title="Les pièces à reprendre"
      items={[
        { label: "Ce qui reste en place", text: "Signalez les sols, les cloisons ou les équipements que vous voulez conserver." },
        { label: "Ce qui doit changer", text: "Indiquez les pièces concernées, leur état actuel et le nouvel usage prévu." },
        { label: "L’accès pendant les travaux", text: "Si le bâtiment reste occupé, précisez les espaces qui doivent rester accessibles." },
      ]}
    />
  );
}
