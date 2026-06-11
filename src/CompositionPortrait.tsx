import React from "react";
import { Audio, Series, staticFile } from "remotion";
import { Scene1PainPoint } from "./scenes/Scene1PainPoint";
import { Scene2ProductReveal } from "./scenes/Scene2ProductReveal";
import { Scene3FeaturesPortrait } from "./scenes/Scene3FeaturesPortrait";
import { Scene4CTA } from "./scenes/Scene4CTA";

// Font imports
const fontStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;600;800&display=swap');
`;

export const OpenPOSPromoPortrait: React.FC<{
  scene1Duration: number;
  scene2Duration: number;
  scene3Duration: number;
  scene4Duration: number;
}> = ({ scene1Duration, scene2Duration, scene3Duration, scene4Duration }) => {
  return (
    <>
      <style>{fontStyles}</style>
      <Audio src={staticFile("assets/voiceover.mp3")} volume={1} />
      <Audio src={staticFile("assets/bg.mp3")} volume={0.2} startFrom={56} loop />
      <Series>
        <Series.Sequence durationInFrames={scene1Duration}>
          <Scene1PainPoint durationInFrames={scene1Duration} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={scene2Duration}>
          <Scene2ProductReveal durationInFrames={scene2Duration} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={scene3Duration}>
          <Scene3FeaturesPortrait durationInFrames={scene3Duration} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={scene4Duration}>
          <Scene4CTA durationInFrames={scene4Duration} />
        </Series.Sequence>
      </Series>
    </>
  );
};
