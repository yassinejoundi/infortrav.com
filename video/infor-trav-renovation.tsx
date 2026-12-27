import { Video } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { staticFile } from "remotion";

const shots = [
  { name: "Préparation sous un escalier", file: "services-renovation.mp4", start: 216, length: 96, focus: "50% 24%" },
  { name: "Ponçage de mur, plan d’illustration", file: "pexels-wall-sanding.mp4", start: 50, length: 72, focus: "50% 16%" },
  { name: "Joints apparents au plafond", file: "renovation-joints.mp4", start: 70, length: 84, focus: "50% 35%" },
  { name: "Plafond en cours de pose", file: "services-plafond.mp4", start: 0, length: 30, focus: "50% 29%" },
];

const overlap = 6;
const timing = linearTiming({ durationInFrames: overlap });
export const renovationFilmFrames = shots.reduce((frames, shot) => frames + shot.length, 0) - (shots.length - 1) * overlap;

export function InforTravRenovation() {
  return (
    <TransitionSeries>
      {shots.flatMap(({ name, file, start, length, focus }, index) => [
        ...(index ? [<TransitionSeries.Transition key={`${file}-fade`} presentation={fade()} timing={timing} />] : []),
        <TransitionSeries.Sequence key={file} name={name} durationInFrames={length}>
          <Video
            src={staticFile(file)}
            trimBefore={start}
            muted
            objectFit="cover"
            style={{ width: "100%", height: "100%", objectPosition: focus }}
          />
        </TransitionSeries.Sequence>,
      ])}
    </TransitionSeries>
  );
}
