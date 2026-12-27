import { Video } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

const cabinetFrames = 84;
const panelFrames = 84;
const copperFrames = 78;
const overlapFrames = 6;
const transition = linearTiming({ durationInFrames: overlapFrames });

export const electricityFilmFrames = cabinetFrames + panelFrames + copperFrames - 2 * overlapFrames;

function CabinetPhoto() {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={staticFile("electricite-armoire.jpeg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 46%",
          scale: interpolate(frame, [0, cabinetFrames - 1], [1, 1.05], { extrapolateRight: "clamp" }),
        }}
      />
    </AbsoluteFill>
  );
}

function PanelDetail() {
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Video
        name="Commandes du tableau électrique"
        src={staticFile("pexels-electrical-panel-detail.mp4")}
        trimBefore={120}
        muted
        objectFit="cover"
        style={{ width: "100%", height: "100%", scale: 1.18, transformOrigin: "62% 50%" }}
      />
    </AbsoluteFill>
  );
}

function CopperBusbars() {
  return (
    <Video
      name="Barres de cuivre dans l’armoire"
      src={staticFile("electricite.mp4")}
      trimBefore={900}
      muted
      objectFit="cover"
      style={{ width: "100%", height: "100%", objectPosition: "50% 70%" }}
    />
  );
}

export function InforTravElectricity() {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Armoire de distribution" durationInFrames={cabinetFrames}>
        <CabinetPhoto />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />
      <TransitionSeries.Sequence name="Commandes électriques" durationInFrames={panelFrames}>
        <PanelDetail />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />
      <TransitionSeries.Sequence name="Raccordements en cuivre" durationInFrames={copperFrames}>
        <CopperBusbars />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
}
