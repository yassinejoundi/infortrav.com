import { Video } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { staticFile } from "remotion";

const shots = [
  { name: "Dessous d’une couverture de terrasse", file: "finitions-terrasse.mp4", start: 318, length: 128, focus: "50% 19%" },
  { name: "Travail en partie haute d’une pièce", file: "finitions.mp4", start: 182, length: 60, focus: "50% 36%" },
  { name: "Ponçage d’un mur, plan d’illustration", file: "pexels-wall-sanding.mp4", start: 50, length: 72, focus: "50% 16%" },
  { name: "Dalles de plafond", file: "finitions-dalles.mp4", start: 261, length: 76, focus: "50% 42%" },
];

const overlap = 6;
const timing = linearTiming({ durationInFrames: overlap });
export const finishesFilmFrames = shots.reduce((total, shot) => total + shot.length, 0) - (shots.length - 1) * overlap;

export function InforTravFinishes() {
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
