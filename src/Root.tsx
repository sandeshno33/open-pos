import "./index.css";
import { Composition } from "remotion";
import { OpenPOSPromo } from "./Composition";
import { OpenPOSPromoPortrait } from "./CompositionPortrait";
import { OpenPOSPromoSquare } from "./CompositionSquare";

// Scene frame budgets (30fps)
// Adjusted for ~8s voiceover + 60 frame padding
const SCENE_1 = 90;   // 3.0s — pain point hook (0s–3s)
const SCENE_2 = 90;   // 3.0s — product reveal (3s–6s)
const SCENE_3 = 143;  // 4.76s — iPhone mockup + features (6s–10:23)
const SCENE_4 = 120;  // 4.0s — CTA + QR (10:23–14:23)

const TOTAL = SCENE_1 + SCENE_2 + SCENE_3 + SCENE_4; // 443 frames = 14.76s

const defaultSceneProps = {
  scene1Duration: SCENE_1,
  scene2Duration: SCENE_2,
  scene3Duration: SCENE_3,
  scene4Duration: SCENE_4,
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Original 16:9 landscape */}
      <Composition
        id="OpenPOSPromo"
        component={OpenPOSPromo}
        durationInFrames={TOTAL}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={defaultSceneProps}
      />

      {/* 9:16 portrait — 1080×1920 */}
      <Composition
        id="OpenPOSPromoPortrait"
        component={OpenPOSPromoPortrait}
        durationInFrames={TOTAL}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={defaultSceneProps}
      />

      {/* 1:1 square — 1080×1080 */}
      <Composition
        id="OpenPOSPromoSquare"
        component={OpenPOSPromoSquare}
        durationInFrames={TOTAL}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={defaultSceneProps}
      />
    </>
  );
};
