// Reusable animation helpers for Remotion

import { interpolate, spring, type SpringConfig } from "remotion";

/** Default spring config: smooth entrance with slight overshoot */
export const defaultSpring: SpringConfig = {
  stiffness: 80,
  damping: 14,
};

/** Snappy spring for fast entrances */
export const snappySpring: SpringConfig = {
  stiffness: 120,
  damping: 16,
};

/** Gentle spring for slow reveals */
export const gentleSpring: SpringConfig = {
  stiffness: 50,
  damping: 18,
};

/** Clamped interpolation shorthand */
export function clampedInterpolate(
  frame: number,
  inputRange: [number, number],
  outputRange: [number, number],
): number {
  return interpolate(frame, inputRange, outputRange, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** Fade-in helper */
export function fadeIn(frame: number, startFrame: number, duration: number = 15): number {
  return clampedInterpolate(frame, [startFrame, startFrame + duration], [0, 1]);
}

/** Fade-out helper */
export function fadeOut(frame: number, endFrame: number, duration: number = 10): number {
  return clampedInterpolate(frame, [endFrame - duration, endFrame], [1, 0]);
}

/** Scene exit fade (last N frames) */
export function sceneExitFade(frame: number, sceneDuration: number, fadeDuration: number = 10): number {
  return clampedInterpolate(frame, [sceneDuration - fadeDuration, sceneDuration], [1, 0]);
}

/** Spring entrance (returns 0→1) */
export function springEntrance(
  frame: number,
  fps: number,
  delay: number = 0,
  config: SpringConfig = defaultSpring,
): number {
  return spring({
    frame: frame - delay,
    fps,
    config,
  });
}

/** Slide-in from direction */
export function slideIn(
  springValue: number,
  distance: number = 60,
  direction: "left" | "right" | "up" | "down" = "up",
): { transform: string } {
  const remaining = (1 - springValue) * distance;
  switch (direction) {
    case "up":
      return { transform: `translateY(${remaining}px)` };
    case "down":
      return { transform: `translateY(${-remaining}px)` };
    case "left":
      return { transform: `translateX(${remaining}px)` };
    case "right":
      return { transform: `translateX(${-remaining}px)` };
  }
}
