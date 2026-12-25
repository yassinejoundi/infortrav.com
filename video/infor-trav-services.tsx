import { Video } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { staticFile } from "remotion";

export const servicesFilmFps = 24;

const shots = [
  { name: "Fondations", source: "services-fondations.mp4", start: 12, focus: "50% 46%" },
  { name: "Préparation sous un escalier", source: "services-renovation.mp4", start: 30, focus: "50% 23%" },
  { name: "Finitions du plafond", source: "services-plafond.mp4", start: 190, focus: "50% 31%" },
  { name: "Armoire électrique", source: "services-electricite.mp4", start: 720, focus: "50% 47%" },
  { name: "Groupe de climatisation", source: "services-climatisation.mp4", start: 444, focus: "50% 36%" },
];

const shotFrames = 84;
const overlap = 6;
export const servicesFilmFrames = shots.length * shotFrames - (shots.length - 1) * overlap;

const cut = linearTiming({ durationInFrames: overlap });

export function InforTravServices() {
  return (
    <TransitionSeries>
      {shots.flatMap(({ name, source, start, focus }, index) => [
        ...(index > 0 ? [<TransitionSeries.Transition key={`${source}-fade`} presentation={fade()} timing={cut} />] : []),
        <TransitionSeries.Sequence key={source} name={name} durationInFrames={shotFrames}>
          <Video
            src={staticFile(source)}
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
