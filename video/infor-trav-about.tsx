import { Video } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

function TeamShot({
  source,
  name,
  durationInFrames,
  focus = "center",
  trimBefore = 0,
}: {
  readonly source: string;
  readonly name: string;
  readonly durationInFrames: number;
  readonly focus?: string;
  readonly trimBefore?: number;
}) {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames - 1], [1.015, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.55, 1),
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#171717" }}>
      <Video
        name={name}
        src={staticFile(source)}
        trimBefore={trimBefore}
        muted
        objectFit="cover"
        style={{
          width: "100%",
          height: "100%",
          objectPosition: focus,
          scale,
        }}
      />
    </AbsoluteFill>
  );
}

export function InforTravAbout() {
  const { fps } = useVideoConfig();
  const fadeDuration = linearTiming({ durationInFrames: 12 });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Intervention extérieure" durationInFrames={104}>
        <TeamShot
          source="team-exterior.mp4"
          name="Intervention sur une façade"
          durationInFrames={104}
          focus="center 58%"
          trimBefore={fps}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={fadeDuration} />

      <TransitionSeries.Sequence name="Préparation des murs" durationInFrames={104}>
        <TeamShot
          source="team-wall-prep.mp4"
          name="Préparation d’un mur"
          durationInFrames={104}
          focus="center 48%"
          trimBefore={6 * fps}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={fadeDuration} />

      <TransitionSeries.Sequence name="Armoire électrique" durationInFrames={104}>
        <TeamShot
          source="team-electrical.mp4"
          name="Intervention dans une armoire électrique"
          durationInFrames={104}
          focus="center 38%"
          trimBefore={fps}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
}
