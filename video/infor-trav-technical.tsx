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

function TechnicalVideoShot({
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
  const scale = interpolate(frame, [0, durationInFrames - 1], [1.01, 1.035], {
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

function TechnicalPhotoShot({
  source,
  name,
  durationInFrames,
  focus = "center",
}: {
  readonly source: string;
  readonly name: string;
  readonly durationInFrames: number;
  readonly focus?: string;
}) {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames - 1], [1.015, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.55, 1),
  });

  return (
    <CanvasImage
      name={name}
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

export function InforTravTechnical() {
  const { fps } = useVideoConfig();
  const transition = linearTiming({ durationInFrames: 12 });

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Armoire électrique — illustration" durationInFrames={76}>
        <TechnicalVideoShot
          source="pexels-electrical-panel.mp4"
          name="Plan d’illustration : un technicien devant un tableau de commande"
          durationInFrames={76}
          trimBefore={fps}
          focus="25% center"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence name="Armoire électrique — chantier" durationInFrames={108}>
        <TechnicalVideoShot
          source="technical-electrical.mp4"
          name="Intervention dans une armoire électrique sur un chantier INFOR TRAV"
          durationInFrames={108}
          trimBefore={2 * fps}
          focus="center 38%"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence name="Unité intérieure — chantier" durationInFrames={76}>
        <TechnicalPhotoShot
          source="technical-indoor-ac.jpeg"
          name="Unité intérieure de climatisation sur un chantier INFOR TRAV"
          durationInFrames={76}
          focus="center 48%"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence name="Groupe extérieur — illustration" durationInFrames={76}>
        <TechnicalVideoShot
          source="pexels-air-conditioning-unit.mp4"
          name="Plan d’illustration : ventilateur d’un groupe extérieur de climatisation"
          durationInFrames={76}
          trimBefore={fps}
          focus="center"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />

      <TransitionSeries.Sequence name="Groupes extérieurs — chantier" durationInFrames={76}>
        <TechnicalPhotoShot
          source="technical-outdoor-ac.jpeg"
          name="Groupes extérieurs de climatisation en toiture sur un chantier INFOR TRAV"
          durationInFrames={76}
          focus="center 54%"
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
}
