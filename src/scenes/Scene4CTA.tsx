import React from "react";
import { useCurrentFrame, useVideoConfig, Img, staticFile, Audio } from "remotion";
import { springEntrance, fadeIn, sceneExitFade, clampedInterpolate } from "../lib/animations";
import { colors, fonts, fontWeights } from "../lib/theme";

interface Scene4Props {
  durationInFrames: number;
}

export const Scene4CTA: React.FC<Scene4Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const exitOpacity = sceneExitFade(frame, durationInFrames, 15);

  // Ken Burns slow zoom
  const scale = clampedInterpolate(frame, [0, durationInFrames], [1.0, 1.04]);

  // Logo small top
  const logoOpacity = fadeIn(frame, 5, 12);

  // Headline entrance
  const headlineSpring = springEntrance(frame, fps, 10);
  const headlineY = (1 - headlineSpring) * 40;

  // Sub text
  const subOpacity = fadeIn(frame, 25, 15);

  // QR code
  const qrSpring = springEntrance(frame, fps, 35, { stiffness: 80, damping: 14 });
  const qrScale = qrSpring;
  const qrOpacity = qrSpring;

  // Scan label
  const scanOpacity = fadeIn(frame, 50, 15);

  // URL
  const urlOpacity = fadeIn(frame, 60, 15);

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
      {/* Ken Burns gradient bg */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
          transform: `scale(${scale})`,
          background: `
            radial-gradient(
              ellipse 60% 60% at 50% 50%,
              ${colors.accentGreen}08 0%,
              ${colors.accentBlue}05 40%,
              ${colors.bg} 100%
            )
          `,
        }}
      />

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
          gap: 0,
        }}
      >
        {/* App Icon Styled Logo */}
        <div
          style={{
            width: 144,
            height: 144,
            backgroundColor: "#fff",
            borderRadius: "22.37%", // iOS Squircle
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: logoOpacity,
            marginBottom: 24,
            boxShadow: "0 10px 30px rgba(0,0,0,0.3), 0 4px 10px rgba(0,0,0,0.2)",
            padding: 20,
          }}
        >
          <Img
            src={staticFile("assets/logo.png")}
            style={{
              width: "100%",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Headline */}
        <div
          style={{
            fontFamily: fonts.display,
            fontWeight: fontWeights.bold,
            fontSize: 72,
            color: colors.text,
            letterSpacing: "-0.03em",
            opacity: headlineSpring,
            transform: `translateY(${headlineY}px)`,
            textAlign: "center",
          }}
        >
          It's completely free.
        </div>

        {/* Sub */}
        <div
          style={{
            fontFamily: fonts.body,
            fontWeight: fontWeights.light,
            fontSize: 24,
            color: colors.muted,
            marginTop: 14,
            opacity: subOpacity,
            textAlign: "center",
          }}
        >
          Download now. No sign-up required.
        </div>

        {/* SFX: Pop sound for QR code */}
        <Audio
          src={staticFile("assets/sound/Drops/Drop 1.mp3")}
          startFrame={35}
          volume={0.7}
        />

        {/* QR Code */}
        <div
          style={{
            marginTop: 40,
            opacity: qrOpacity,
            transform: `scale(${qrScale})`,
          }}
        >
          <Img
            src={staticFile("assets/qr-code.png")}
            style={{
              width: 220,
              height: 220,
              borderRadius: 16,
            }}
          />
        </div>

        {/* Scan label */}
        <div
          style={{
            marginTop: 16,
            fontFamily: fonts.display,
            fontWeight: fontWeights.semi,
            fontSize: 16,
            color: colors.accentGreen,
            letterSpacing: "0.06em",
            opacity: scanOpacity,
          }}
        >
          Scan to get started
        </div>

        {/* URL */}
        <div
          style={{
            marginTop: 24,
            fontFamily: fonts.body,
            fontWeight: fontWeights.light,
            fontSize: 14,
            color: colors.dim,
            opacity: urlOpacity,
          }}
        >
          brandbuilder.com.np
        </div>
      </div>
    </div>
  );
};
