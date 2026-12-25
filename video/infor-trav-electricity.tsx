import { Video } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { staticFile } from "remotion";

const source = staticFile("electricite.mp4");
const arrivalFrames = 74;
const workFrames = 84;
const detailFrames = 94;

export const electricityFilmFrames = arrivalFrames + workFrames + detailFrames;

export function InforTravElectricity() {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Arrivée des câbles" durationInFrames={arrivalFrames}>
        <Video name="Câbles au-dessus de l’armoire" src={source} trimBefore={143} muted objectFit="cover"
          style={{ width: "100%", height: "100%", objectPosition: "50% 35%" }} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Sequence name="Intervention devant l’armoire" durationInFrames={workFrames}>
        <Video name="Travail devant l’armoire" src={source} trimBefore={452} muted objectFit="cover"
          style={{ width: "100%", height: "100%", objectPosition: "50% 54%" }} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Sequence name="Détail des raccordements" durationInFrames={detailFrames}>
        <Video name="Raccordements en cuivre" src={source} trimBefore={798} muted objectFit="cover"
          style={{ width: "100%", height: "100%", objectPosition: "50% 56%" }} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
}
