import { Video } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  AbsoluteFill,
  CanvasImage,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

function FullBleedPhoto({
  source,
  focus = "center",
  durationInFrames,
  motion = true,
}: {
  readonly source: string;
  readonly focus?: string;
  readonly durationInFrames: number;
  readonly motion?: boolean;
}) {
  const frame = useCurrentFrame();
  const scale = motion
    ? interpolate(frame, [0, durationInFrames - 1], [1.025, 1.065], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.45, 0, 0.55, 1),
      })
    : 1.025;

  return (
    <CanvasImage
      src={staticFile(source)}
      fit="cover"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectPosition: focus,
        scale,
      }}
    />
  );
}

function FullBleedVideo({
  source,
  name,
  durationInFrames,
  trimBefore = 0,
  focus = "center",
}: {
  readonly source: string;
  readonly name: string;
  readonly durationInFrames: number;
  readonly trimBefore?: number;
  readonly focus?: string;
}) {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames - 1], [1, 1.02], {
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
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectPosition: focus,
          scale,
        }}
      />
    </AbsoluteFill>
  );
}

export function InforTravHero() {
  const { fps } = useVideoConfig();
  const transition = linearTiming({ durationInFrames: 14 });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Fondations" durationInFrames={24}>
        <FullBleedPhoto
          source="foundations.jpeg"
          focus="center 52%"
          durationInFrames={24}
          motion={false}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence name="Façade" durationInFrames={80}>
        <FullBleedVideo
          source="facade.mp4"
          name="Façade en chantier"
          durationInFrames={80}
          trimBefore={fps}
          focus="center 25%"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence name="Chantier" durationInFrames={80}>
        <FullBleedVideo
          source="pexels-worker.mp4"
          name="Travail sur un chantier"
          durationInFrames={80}
          trimBefore={fps}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence name="Finitions" durationInFrames={80}>
        <FullBleedVideo
          source="finitions.mp4"
          name="Travaux de finition"
          durationInFrames={80}
          trimBefore={fps}
          focus="center top"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence name="Électricité" durationInFrames={80}>
        <FullBleedVideo
          source="electricite.mp4"
          name="Installation électrique"
          durationInFrames={80}
          trimBefore={31 * fps}
          focus="center 35%"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence name="Climatisation" durationInFrames={76}>
        <FullBleedPhoto
          source="climatisation.jpeg"
          focus="center 57%"
          durationInFrames={76}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence name="Boucle construction" durationInFrames={24}>
        <FullBleedPhoto
          source="foundations.jpeg"
          focus="center 52%"
          durationInFrames={24}
          motion={false}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
}
