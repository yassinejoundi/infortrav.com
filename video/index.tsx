import { Composition, registerRoot } from "remotion";
import { InforTravHero } from "./infor-trav-hero";
import { InforTravAbout } from "./infor-trav-about";

function RemotionRoot() {
  return (
    <>
      <Composition
        id="InforTravHero"
        component={InforTravHero}
        durationInFrames={360}
        fps={24}
        width={960}
        height={720}
      />
      <Composition
        id="InforTravAbout"
        component={InforTravAbout}
        durationInFrames={288}
        fps={24}
        width={720}
        height={960}
      />
    </>
  );
}

registerRoot(RemotionRoot);
