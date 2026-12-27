import { Video } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { staticFile } from "remotion";

const equipment = staticFile("climatisation-groupe.mp4");
const ceiling = staticFile("climatisation-plafond.mp4");
const outdoorUnit = staticFile("pexels-air-conditioning-unit.mp4");
const ceilingFrames = 48;
const detailFrames = 84;
const outdoorFrames = 60;

export const coolingFilmFrames = ceilingFrames + detailFrames + outdoorFrames;

export function InforTravCooling() {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Unité intérieure" durationInFrames={ceilingFrames}>
        <Video name="Unité intérieure dans un local" src={ceiling} trimBefore={0} muted objectFit="cover"
          style={{ width: "100%", height: "100%", objectPosition: "50% 100%" }} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Sequence name="Ventilateur sur son support" durationInFrames={detailFrames}>
        <Video name="Ventilateur sur son support" src={equipment} trimBefore={276} muted objectFit="cover"
          style={{ width: "100%", height: "100%", objectPosition: "50% 47%" }} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Sequence name="Unité extérieure en marche" durationInFrames={outdoorFrames}>
        <Video name="Ventilateur de l’unité extérieure en fonctionnement" src={outdoorUnit} trimBefore={0} muted objectFit="cover"
          style={{ width: "100%", height: "100%", objectPosition: "90% 50%" }} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
}
