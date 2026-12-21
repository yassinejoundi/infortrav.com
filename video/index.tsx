import { Composition, registerRoot } from "remotion";
import { InforTravHero } from "./infor-trav-hero";

function RemotionRoot() {
  return (
    <Composition
      id="InforTravHero"
      component={InforTravHero}
      durationInFrames={360}
      fps={24}
      width={960}
      height={720}
    />
  );
}

registerRoot(RemotionRoot);
