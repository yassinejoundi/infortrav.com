import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  CanvasImage,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const COLORS = {
  canvas: "#F7F6F3",
  ink: "#171717",
  muted: "#57534E",
  orange: "#FF7900",
  white: "#FFFFFF",
};

const PANEL_WIDTH = 340;
const SCENE_COUNT = 6;

type ShotProps = {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly children: React.ReactNode;
  readonly stock?: boolean;
  readonly fadeIn?: boolean;
};

function Shot({
  number,
  title,
  description,
  children,
  stock = false,
  fadeIn = true,
}: ShotProps) {
  const frame = useCurrentFrame();
  const opacity = fadeIn
    ? interpolate(frame, [0, 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          left: 0,
          width: PANEL_WIDTH,
          padding: "46px 38px 36px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          color: COLORS.ink,
          backgroundColor: COLORS.canvas,
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.08em",
            lineHeight: 1,
          }}
        >
          INFOR <span style={{ color: COLORS.orange }}>TRAV</span>
        </div>
        <div
          style={{
            width: 48,
            height: 4,
            marginTop: 25,
            backgroundColor: COLORS.orange,
          }}
        />
        <p
          style={{
            margin: "28px 0 12px",
            color: COLORS.muted,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.13em",
            textTransform: "uppercase",
          }}
        >
          Chantier & savoir-faire
        </p>
        <h2
          style={{
            maxWidth: 260,
            margin: 0,
            fontSize: title.length > 13 ? 43 : 50,
            fontWeight: 600,
            letterSpacing: "-0.055em",
            lineHeight: 1.02,
            textWrap: "balance",
          }}
        >
          {title}
        </h2>
        <p
          style={{
            maxWidth: 230,
            margin: "18px 0 0",
            color: COLORS.muted,
            fontSize: 22,
            lineHeight: 1.25,
          }}
        >
          {description}
        </p>
        <div style={{ flex: 1 }} />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: COLORS.muted,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.1em",
          }}
        >
          <span style={{ color: COLORS.orange }}>{number}</span>
          <span style={{ width: 34, height: 1, backgroundColor: COLORS.muted }} />
          <span>0{SCENE_COUNT}</span>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          inset: "0 0 0 340px",
          overflow: "hidden",
        }}
      >
        <AbsoluteFill style={{ opacity }}>
          {children}
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(23,23,23,0.02) 56%, rgba(23,23,23,0.28) 100%)",
            }}
          />
          {stock ? (
            <div
              style={{
                position: "absolute",
                right: 24,
                top: 24,
                padding: "9px 12px",
                border: "1px solid rgba(255,255,255,0.76)",
                borderRadius: 3,
                color: COLORS.white,
                backgroundColor: "rgba(23,23,23,0.68)",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Images de stock
            </div>
          ) : null}
        </AbsoluteFill>
      </div>
    </AbsoluteFill>
  );
}

function Photo({ source, focus = "center" }: { readonly source: string; readonly focus?: string }) {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale = interpolate(frame, [0, durationInFrames - 1], [1.02, 1.085], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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

function ClosingCard() {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [0, 47], [0.98, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        gap: 25,
        padding: 45,
        backgroundColor: COLORS.canvas,
        fontFamily: "Arial, Helvetica, sans-serif",
        textAlign: "center",
        opacity,
        scale,
      }}
    >
      <CanvasImage
        src={staticFile("infor-trav.png")}
        fit="contain"
        style={{ width: 360, height: 128 }}
      />
      <div style={{ width: 72, height: 4, backgroundColor: COLORS.orange }} />
      <p
        style={{
          margin: 0,
          color: COLORS.ink,
          fontSize: 27,
          fontWeight: 600,
          letterSpacing: "-0.03em",
        }}
      >
        Un projet à concrétiser ?
      </p>
      <p
        style={{
          margin: 0,
          color: COLORS.muted,
          fontSize: 17,
        }}
      >
        Parlons de vos travaux.
      </p>
    </AbsoluteFill>
  );
}

export function InforTravHero() {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.canvas }}>
      <Sequence name="Gros œuvre · photo INFOR TRAV" from={0} durationInFrames={60}>
        <Shot number="01" title="Construire" description="Du gros œuvre aux premiers volumes." fadeIn={false}>
          <Photo source="foundations.jpeg" focus="center 52%" />
        </Shot>
      </Sequence>
      <Sequence name="Façade · vidéo INFOR TRAV" from={54} durationInFrames={60}>
        <Shot number="02" title="Rénover" description="Faire évoluer votre habitat.">
          <Video
            name="Façade en chantier"
            src={staticFile("facade.mp4")}
            trimBefore={1 * fps}
            muted
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
        </Shot>
      </Sequence>
      <Sequence name="Plan de stock · Pexels" from={108} durationInFrames={54}>
        <Shot number="03" title="Sur le terrain" description="Un plan de stock pour illustrer le chantier." stock>
          <Video
            name="Plan de stock Pexels"
            src={staticFile("pexels-worker.mp4")}
            trimBefore={1 * fps}
            muted
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
        </Shot>
      </Sequence>
      <Sequence name="Finitions · vidéo INFOR TRAV" from={156} durationInFrames={60}>
        <Shot number="04" title="Finitions" description="Le soin du détail, jusqu’au dernier geste.">
          <Video
            name="Travaux de finition"
            src={staticFile("finitions.mp4")}
            trimBefore={1 * fps}
            muted
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
        </Shot>
      </Sequence>
      <Sequence name="Électricité · vidéo INFOR TRAV" from={210} durationInFrames={60}>
        <Shot number="05" title="Électricité" description="Des installations pensées pour votre projet.">
          <Video
            name="Détail d’une installation électrique"
            src={staticFile("electricite.mp4")}
            trimBefore={31 * fps}
            muted
            objectFit="cover"
            style={{ width: "100%", height: "100%" }}
          />
        </Shot>
      </Sequence>
      <Sequence name="Climatisation · photo INFOR TRAV" from={264} durationInFrames={54}>
        <Shot number="06" title="Climatisation" description="Des équipements intégrés à votre chantier.">
          <Photo source="climatisation.jpeg" focus="center 57%" />
        </Shot>
      </Sequence>
      <Sequence name="Signature INFOR TRAV" from={312} durationInFrames={48}>
        <ClosingCard />
      </Sequence>
    </AbsoluteFill>
  );
}
