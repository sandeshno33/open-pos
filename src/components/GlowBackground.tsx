import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { clampedInterpolate } from "../lib/animations";
import { colors } from "../lib/theme";

export const GlowBackground: React.FC<{
  style?: React.CSSProperties;
}> = ({ style }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Slow breathing pulse
  const pulse = clampedInterpolate(
    Math.sin(frame * 0.03) * 100,
    [-100, 100],
    [0.3, 0.6],
  );

  const gradientSize = clampedInterpolate(
    Math.sin(frame * 0.02) * 100,
    [-100, 100],
    [30, 45],
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width,
        height,
        background: `
          radial-gradient(
            ellipse ${gradientSize}% ${gradientSize}% at 50% 50%,
            ${colors.accentGreen}${Math.round(pulse * 25).toString(16).padStart(2, "0")} 0%,
            ${colors.accentBlue}${Math.round(pulse * 15).toString(16).padStart(2, "0")} 40%,
            ${colors.bg} 100%
          )
        `,
        ...style,
      }}
    />
  );
};
