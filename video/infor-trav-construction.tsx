import { Video } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { staticFile } from "remotion";

const shots = [
  { name: "Ferraillage des fondations", file: "services-fondations.mp4", start: 8, length: 84, focus: "50% 45%" },
  { name: "Travail sur un mur extérieur", file: "construction-mur.mp4", start: 614, length: 84, focus: "50% 31%" },
  { name: "Vue de façade", file: "facade.mp4", start: 45, length: 96, focus: "50% 42%" },
];

const overlap = 6;
const timing = linearTiming({ durationInFrames: overlap });
export const constructionFilmFrames = shots.reduce((frames, shot) => frames + shot.length, 0) - (shots.length - 1) * overlap;

export function InforTravConstruction() {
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
