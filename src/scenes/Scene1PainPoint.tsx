import React from "react";
import { useCurrentFrame, useVideoConfig, random } from "remotion";
import { springEntrance, fadeIn, sceneExitFade } from "../lib/animations";
import { GlowBackground } from "../components/GlowBackground";
import { colors, fonts, fontWeights } from "../lib/theme";

interface Scene1Props {
  durationInFrames: number;
}

// Floating dollar signs in background
const DollarRain: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const count = 18;

  return (
    <>
      {new Array(count).fill(0).map((_, i) => {
        const x = random(`dollar-x-${i}`) * width;
        const startY = random(`dollar-y-${i}`) * -200 - 50;
        const speed = 0.4 + random(`dollar-speed-${i}`) * 0.6;
        const size = 14 + random(`dollar-size-${i}`) * 14;
        const opacity = 0.04 + random(`dollar-opacity-${i}`) * 0.06;
        const y = startY + frame * speed;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y % (height + 200),
              fontSize: size,
              color: colors.muted,
              opacity,
              fontFamily: fonts.display,
              fontWeight: fontWeights.light,
              userSelect: "none",
              pointerEvents: "none",
            }}
          >
            $
          </div>
        );
      })}
    </>
  );
};

// Word-by-word text animation
const AnimatedWords: React.FC<{
  text: string;
  startFrame: number;
  stagger?: number;
  style?: React.CSSProperties;
}> = ({ text, startFrame, stagger = 4, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 14px", ...style }}>
      {words.map((word, i) => {
        const wordDelay = startFrame + i * stagger;
        const s = springEntrance(frame, fps, wordDelay);
        const translateY = (1 - s) * 30;

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: s,
              transform: `translateY(${translateY}px)`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const Scene1PainPoint: React.FC<Scene1Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const exitOpacity = sceneExitFade(frame, durationInFrames);
  const subFade = fadeIn(frame, 30, 20);

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        backgroundColor: colors.bg,
        overflow: "hidden",
        opacity: exitOpacity,
      }}
    >
      <GlowBackground />
      <DollarRain />

      {/* Content */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
        }}
      >
        <AnimatedWords
          text="Still paying to manage your inventory?"
          startFrame={8}
          stagger={3}
          style={{
            fontFamily: fonts.display,
            fontWeight: fontWeights.bold,
            fontSize: 56,
            color: colors.text,
            lineHeight: 1.3,
            maxWidth: 1000,
            textAlign: "center",
          }}
        />

        <div
          style={{
            marginTop: 30,
            fontFamily: fonts.body,
            fontWeight: fontWeights.light,
            fontSize: 24,
            color: colors.muted,
            opacity: subFade,
            textAlign: "center",
          }}
        >
          Most POS software costs $30–$100/month.
        </div>
      </div>
    </div>
  );
};
