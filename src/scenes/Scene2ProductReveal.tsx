import React from "react";
import { useCurrentFrame, useVideoConfig, Img, staticFile, random, Audio } from "remotion";
import { springEntrance, fadeIn, sceneExitFade, clampedInterpolate } from "../lib/animations";
import { colors, fonts, fontWeights } from "../lib/theme";

interface Scene2Props {
  durationInFrames: number;
}

// Sparkle ring around logo
const SparkleRing: React.FC<{ frame: number }> = ({ frame }) => {
  const count = 12;
  return (
    <svg
      width={520}
      height={520}
      viewBox="0 0 520 520"
      style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", pointerEvents: "none" }}
    >
      {new Array(count).fill(0).map((_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const delay = random(`sparkle-delay-${i}`) * 30;
        const progress = clampedInterpolate(frame - delay, [15, 45], [0, 1]);
        const radius = 160 + progress * 80;
        const cx = 260 + Math.cos(angle) * radius;
        const cy = 260 + Math.sin(angle) * radius;
        const opacity = clampedInterpolate(progress, [0, 0.3, 1], [0, 0.8, 0] as any);
        const r = 3 + random(`sparkle-size-${i}`) * 4;

        // Manual opacity calculation since 3-stop interpolate may not work directly
        const opacityVal = progress < 0.3
          ? clampedInterpolate(progress, [0, 0.3], [0, 0.8])
          : clampedInterpolate(progress, [0.3, 1], [0.8, 0]);

        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r * (1 - progress * 0.5)}
            fill={colors.accentGreen}
            opacity={opacityVal}
          />
        );
      })}
    </svg>
  );
};

// Typewriter effect for tagline
const Typewriter: React.FC<{
  text: string;
  startFrame: number;
  speed?: number;
  style?: React.CSSProperties;
}> = ({ text, startFrame, speed = 1.5, style }) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const charsVisible = Math.min(Math.floor(elapsed * speed), text.length);
  const showCursor = elapsed % 12 < 6 && charsVisible < text.length;

  return (
    <div style={style}>
      <span>{text.slice(0, charsVisible)}</span>
      <span
        style={{
          opacity: showCursor || charsVisible >= text.length ? 0 : 1,
          color: colors.accentGreen,
        }}
      >
        ▋
      </span>
    </div>
  );
};

export const Scene2ProductReveal: React.FC<Scene2Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const exitOpacity = sceneExitFade(frame, durationInFrames);

  // Logo drop-in from above
  const logoSpring = springEntrance(frame, fps, 5, { stiffness: 80, damping: 14 });
  const logoTranslateY = (1 - logoSpring) * -120;
  const logoOpacity = logoSpring;

  // Glow bloom on arrival
  const glowIntensity = clampedInterpolate(frame, [15, 30, 50], [0, 1, 0.3] as any);
  const glowVal = frame < 30
    ? clampedInterpolate(frame, [15, 30], [0, 1])
    : clampedInterpolate(frame, [30, 50], [1, 0.3]);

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
      {/* Radial glow behind logo */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -55%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.accentGreen}${Math.round(glowVal * 50).toString(16).padStart(2, "0")} 0%, ${colors.accentBlue}${Math.round(glowVal * 20).toString(16).padStart(2, "0")} 40%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Center content */}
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
        {/* SFX: Cinematic Riser building up to frame 40 */}
        <Audio
          src={staticFile("assets/sound/Risers/Cinematic Riser 1.mp3")}
          startFrom={0}
          endAt={45}
          volume={0.8}
        />

        {/* SFX: Impact/Drop at the moment of reveal */}
        <Audio
          src={staticFile("assets/sound/Impacts/Cinematic Impact.mp3")}
          startFrame={40}
          volume={1}
        />

        <div style={{ position: "relative" }}>
          {/* App icon container */}
          <div
            style={{
              width: 360,
              height: 360,
              borderRadius: "22.37%",
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: logoOpacity,
              transform: `translateY(${logoTranslateY}px)`,
              boxShadow: `
                0 8px 40px rgba(0,0,0,0.4),
                0 0 ${glowVal * 80}px ${colors.accentGreen}50,
                0 0 ${glowVal * 120}px ${colors.accentGreen}30,
                0 0 ${glowVal * 160}px ${colors.accentBlue}15
              `,
              overflow: "hidden",
            }}
          >
            <Img
              src={staticFile("assets/logo.png")}
              style={{
                width: 260,
                height: "auto",
              }}
            />
          </div>
          <SparkleRing frame={frame} />
        </div>

        <Typewriter
          text="Open POS — Free. Offline. Yours."
          startFrame={25}
          speed={1.8}
          style={{
            marginTop: 40,
            fontFamily: fonts.display,
            fontWeight: fontWeights.semi,
            fontSize: 36,
            color: colors.text,
            letterSpacing: "0.02em",
          }}
        />
      </div>
    </div>
  );
};
