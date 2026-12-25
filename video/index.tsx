import { Composition, registerRoot } from "remotion";
import { InforTravHero } from "./infor-trav-hero";
import { InforTravAbout } from "./infor-trav-about";
import { InforTravTechnical } from "./infor-trav-technical";
import { InforTravServices, servicesFilmFps, servicesFilmFrames } from "./infor-trav-services";
import { InforTravConstruction, constructionFilmFrames } from "./infor-trav-construction";
import { InforTravRenovation, renovationFilmFrames } from "./infor-trav-renovation";
import { InforTravFinishes, finishesFilmFrames } from "./infor-trav-finishes";
import { InforTravElectricity, electricityFilmFrames } from "./infor-trav-electricity";
import { InforTravCooling, coolingFilmFrames } from "./infor-trav-cooling";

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
        id="InforTravConstruction"
        component={InforTravConstruction}
        durationInFrames={constructionFilmFrames}
        fps={24}
        width={960}
        height={720}
      />
      <Composition
        id="InforTravRenovation"
        component={InforTravRenovation}
        durationInFrames={renovationFilmFrames}
        fps={24}
        width={960}
        height={720}
      />
      <Composition
        id="InforTravFinishes"
        component={InforTravFinishes}
        durationInFrames={finishesFilmFrames}
        fps={24}
        width={960}
        height={720}
      />
      <Composition
        id="InforTravElectricity"
        component={InforTravElectricity}
        durationInFrames={electricityFilmFrames}
        fps={24}
        width={960}
        height={720}
      />
      <Composition
        id="InforTravCooling"
        component={InforTravCooling}
        durationInFrames={coolingFilmFrames}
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
      <Composition
        id="InforTravTechnical"
        component={InforTravTechnical}
        durationInFrames={364}
        fps={24}
        width={720}
        height={960}
      />
      <Composition
        id="InforTravServices"
        component={InforTravServices}
        durationInFrames={servicesFilmFrames}
        fps={servicesFilmFps}
        width={960}
        height={720}
      />
    </>
  );
}

registerRoot(RemotionRoot);
