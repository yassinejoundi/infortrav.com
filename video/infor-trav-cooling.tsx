import { Video } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { staticFile } from "remotion";

const equipment = staticFile("climatisation-groupe.mp4");
const ceiling = staticFile("climatisation-plafond.mp4");
const ceilingFrames = 68;
const detailFrames = 60;
const unitFrames = 112;

export const coolingFilmFrames = ceilingFrames + detailFrames + unitFrames;

export function InforTravCooling() {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Unité en plafond" durationInFrames={ceilingFrames}>
        <Video name="Unité de climatisation au plafond" src={ceiling} trimBefore={368} muted objectFit="cover"
          style={{ width: "100%", height: "100%", objectPosition: "50% 24%" }} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Sequence name="Raccord sous l’unité" durationInFrames={detailFrames}>
        <Video name="Raccord et support" src={equipment} trimBefore={638} muted objectFit="cover"
          style={{ width: "100%", height: "100%", objectPosition: "50% 47%" }} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Sequence name="Ventilateur du groupe" durationInFrames={unitFrames}>
        <Video name="Ventilateur sur son support" src={equipment} trimBefore={287} muted objectFit="cover"
          style={{ width: "100%", height: "100%", objectPosition: "50% 31%" }} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
}
