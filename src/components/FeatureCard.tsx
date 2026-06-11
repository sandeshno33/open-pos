import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { springEntrance } from "../lib/animations";
import { colors, fonts, fontWeights } from "../lib/theme";

interface FeatureCardProps {
  icon: React.ReactNode;
  headline: string;
  sub: string;
  delay: number;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  headline,
  sub,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = springEntrance(frame, fps, delay);
  const translateX = (1 - entrance) * 80;
  const opacity = entrance;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 28,
        background: colors.surface,
        border: `1px solid ${colors.border}`,
        borderLeft: `4px solid ${colors.accentGreen}`,
        borderRadius: 20,
        padding: "28px 36px",
        opacity,
        transform: `translateX(${translateX}px)`,
        width: 700,
      }}
    >
      <div
        style={{
          fontSize: 44,
          lineHeight: 1,
          flexShrink: 0,
          width: 56,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div
          style={{
            fontFamily: fonts.display,
            fontWeight: fontWeights.semi,
            fontSize: 28,
            color: colors.text,
            letterSpacing: "-0.02em",
          }}
        >
          {headline}
        </div>
        <div
          style={{
            fontFamily: fonts.body,
            fontWeight: fontWeights.light,
            fontSize: 18,
            color: colors.muted,
          }}
        >
          {sub}
        </div>
      </div>
    </div>
  );
};
