import { Video } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { staticFile } from "remotion";

export const servicesFilmFps = 24;

const shots = [
  { name: "Fondations", source: "services-fondations.mp4", start: 12, durationInFrames: 72, focus: "50% 46%" },
  { name: "Préparation sous un escalier", source: "services-renovation.mp4", start: 30, durationInFrames: 72, focus: "50% 23%" },
  { name: "Finitions du plafond", source: "services-plafond.mp4", start: 190, durationInFrames: 72, focus: "50% 31%" },
  { name: "Installation électrique", source: "services-electricite.mp4", start: 720, durationInFrames: 72, focus: "50% 47%" },
  { name: "Armoire électrique, plan d’illustration", source: "pexels-electrical-panel-detail.mp4", start: 36, durationInFrames: 60, focus: "50% 50%" },
  { name: "Groupe de climatisation", source: "services-climatisation.mp4", start: 444, durationInFrames: 72, focus: "50% 36%" },
  { name: "Unité extérieure, plan d’illustration", source: "pexels-air-conditioning-unit.mp4", start: 48, durationInFrames: 60, focus: "50% 50%" },
];

const overlap = 6;
export const servicesFilmFrames = shots.reduce((frames, shot) => frames + shot.durationInFrames, 0) - (shots.length - 1) * overlap;

const cut = linearTiming({ durationInFrames: overlap });

export function InforTravServices() {
  return (
    <TransitionSeries>
      {shots.flatMap(({ name, source, start, durationInFrames, focus }, index) => [
        ...(index > 0 ? [<TransitionSeries.Transition key={`${source}-fade`} presentation={fade()} timing={cut} />] : []),
        <TransitionSeries.Sequence key={source} name={name} durationInFrames={durationInFrames}>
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
