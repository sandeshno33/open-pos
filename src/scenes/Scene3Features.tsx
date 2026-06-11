/**
 * Scene3IPhoneMockup.tsx
 * ──────────────────────
 * OpenPOS — iPhone mockup scene for Remotion
 *
 * Layout:  Left half = iPhone (splash → POS screen)
 *          Right half = Feature list (staggered reveal)
 *          Both centered vertically in 1920×1080 composition
 */

import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  staticFile,
  Audio,
} from "remotion";

// ─── Timing constants (frames @ 30fps) ───────────────────────────────────────
const SPLASH_OUT_START = 20;
const SPLASH_OUT_END   = 35;
const POS_IN_START     = 30;
const POS_IN_END       = 50;
const FEATURE_START    = 35;
const FEATURE_STAGGER  = 10;

// ─── Brand colors ─────────────────────────────────────────────────────────────
const C = {
  bg:          "#0a0a0f",
  surface:     "#131318",
  border:      "#1e1e26",
  accentGreen: "#7ed321",
  accentBlue:  "#4fa3e0",
  text:        "#f5f5f7",
  muted:       "#86868b",
  dim:         "#3d3d3f",
  posLight:    "#eef0f5",
  posBorder:   "#dde0e8",
  posText:     "#1a1d23",
  posMuted:    "#6b7280",
  posChip:     "#e8eaf0",
  posChipSel:  "#d0d4e8",
  posCard:     "#f5f6fa",
};

// ─── Feature list data ────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: "📦",
    title: "Track Inventory",
    desc: "Real-time stock levels & low-stock alerts",
    color: C.accentGreen,
  },
  {
    icon: "💰",
    title: "Monitor Profits",
    desc: "Daily sales summaries & analytics",
    color: C.accentBlue,
  },
  {
    icon: "📡",
    title: "100% Offline",
    desc: "No internet required — works anywhere",
    color: "#f5a623",
  },
  {
    icon: "🆓",
    title: "Completely Free",
    desc: "No subscription, no hidden fees",
    color: "#e55c5c",
  },
];

// ─── Lucide-style inline SVG icons ────────────────────────────────────────────
const IconMenu = ({ size = 20, color = C.posText }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6"  x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const IconSearch = ({ size = 16, color = C.posMuted }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const IconStar = ({ size = 14, color = C.posMuted }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const IconCart = ({ size = 20, color = C.posText }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const IconDots = ({ size = 20, color = C.posText }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
  </svg>
);

const IconFilter = ({ size = 18, color = C.posMuted }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" />
  </svg>
);

const IconList = ({ size = 18, color = C.posMuted }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
);

// ─── POS product card ─────────────────────────────────────────────────────────
const ProductCard = ({
  name,
  price,
  opacity = 1,
}: {
  name: string;
  price: string;
  opacity?: number;
}) => (
  <div
    style={{
      background: C.posCard,
      border: `1px solid ${C.posBorder}`,
      borderRadius: 16,
      padding: "16px 14px 12px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      height: 120,
      opacity,
    }}
  >
    <span style={{ fontFamily: "'Courier New', monospace", fontSize: 15, fontWeight: 600, color: C.posText, lineHeight: 1.3 }}>
      {name}
    </span>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontFamily: "'Courier New', monospace", fontSize: 14, color: C.posText }}>
        $ {price}
      </span>
      <IconStar size={14} color={C.posMuted} />
    </div>
  </div>
);

// ─── iPhone frame + screen ───────────────────────────────────────────────────
const IPhoneScreen = ({ frame }: { frame: number }) => {
  // Splash opacity (fades out)
  const splashOpacity = interpolate(
    frame,
    [SPLASH_OUT_START, SPLASH_OUT_END],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // POS screen slides up from below
  const posY = interpolate(
    frame,
    [POS_IN_START, POS_IN_END],
    [30, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const posOpacity = interpolate(
    frame,
    [POS_IN_START, POS_IN_END],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const PHONE_W = 380;
  const PHONE_H = 790;
  const BEZEL = 12;
  const SCREEN_W = PHONE_W - BEZEL * 2;
  const SCREEN_H = PHONE_H - BEZEL * 2;

  return (
    <div
      style={{
        width: PHONE_W,
        height: PHONE_H,
        borderRadius: 54,
        border: `${BEZEL}px solid #1c1c1e`,
        background: "#111",
        boxShadow: `
          0 0 0 1px #2a2a2e,
          0 40px 80px rgba(0,0,0,0.7),
          0 20px 40px rgba(0,0,0,0.4),
          inset 0 1px 0 rgba(255,255,255,0.06)
        `,
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {/* Side buttons */}
      <div style={{ position: "absolute", left: -13, top: 100, width: 4, height: 32, background: "#2a2a2e", borderRadius: "2px 0 0 2px" }} />
      <div style={{ position: "absolute", left: -13, top: 144, width: 4, height: 56, background: "#2a2a2e", borderRadius: "2px 0 0 2px" }} />
      <div style={{ position: "absolute", left: -13, top: 210, width: 4, height: 56, background: "#2a2a2e", borderRadius: "2px 0 0 2px" }} />
      <div style={{ position: "absolute", right: -13, top: 160, width: 4, height: 72, background: "#2a2a2e", borderRadius: "0 2px 2px 0" }} />

      {/* Screen area */}
      <div style={{ width: SCREEN_W, height: SCREEN_H, borderRadius: 36, overflow: "hidden", position: "relative", background: "#fff" }}>

        {/* Dynamic Island */}
        <div style={{
          position: "absolute", top: 10, left: "50%",
          transform: "translateX(-50%)",
          width: 80, height: 24,
          background: "#000",
          borderRadius: 12,
          zIndex: 10,
        }} />

        {/* ── SPLASH SCREEN ── */}
        <div style={{
          position: "absolute", inset: 0,
          background: "#fff",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          gap: 12,
          opacity: splashOpacity,
          zIndex: 5,
        }}>
          <Img
            src={staticFile("assets/logo.png")}
            style={{ width: 150, height: 150, objectFit: "contain" }}
          />
          <span style={{
            fontFamily: "'Courier New', monospace",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: 3,
            color: "#7ed321",
            textTransform: "uppercase",
          }}>
            Open POS
          </span>
        </div>

        {/* ── POS SCREEN ── */}
        <div style={{
          position: "absolute", inset: 0,
          background: C.posLight,
          opacity: posOpacity,
          transform: `translateY(${posY}px)`,
          display: "flex", flexDirection: "column",
          fontFamily: "'Courier New', monospace",
          zIndex: 4,
        }}>
          {/* Status bar */}
          <div style={{
            height: 44, background: C.posLight,
            display: "flex", alignItems: "flex-end",
            justifyContent: "space-between",
            paddingBottom: 4, paddingLeft: 20, paddingRight: 20,
          }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.posText }}>5:37</span>
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              <span style={{ fontSize: 8, color: C.posText }}>▲▲▲</span>
              <span style={{ fontSize: 8, color: C.posText }}>🔋</span>
            </div>
          </div>

          {/* App header */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "8px 16px",
            background: C.posLight,
          }}>
            <IconMenu size={18} color={C.posText} />
            <span style={{ fontWeight: 700, fontSize: 20, color: C.posText, letterSpacing: 0.5 }}>POS</span>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <IconCart size={18} color={C.posMuted} />
              <IconDots size={16} color={C.posText} />
            </div>
          </div>

          {/* Search bar */}
          <div style={{ padding: "6px 12px", display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{
              flex: 1, background: "#e2e5ee",
              borderRadius: 20, padding: "7px 12px",
              display: "flex", alignItems: "center", gap: 6,
            }}>
              <IconSearch size={13} color={C.posMuted} />
              <span style={{ fontSize: 13, color: C.posMuted }}>Search products ...</span>
            </div>
            <div style={{
              width: 30, height: 30, borderRadius: 8, background: "#e2e5ee",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <IconFilter size={14} color={C.posMuted} />
            </div>
            <div style={{
              width: 30, height: 30, borderRadius: 8, background: "#e2e5ee",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <IconList size={14} color={C.posMuted} />
            </div>
          </div>

          {/* Category chips */}
          <div style={{ display: "flex", gap: 6, padding: "4px 12px", overflowX: "hidden" }}>
            {[{ label: "★", sel: false }, { label: "All", sel: true }, { label: "Drinks", sel: false }, { label: "Food", sel: false }].map((c) => (
              <div key={c.label} style={{
                background: c.sel ? C.posChipSel : C.posChip,
                border: c.sel ? "1.5px solid #a0a8c0" : `1px solid ${C.posBorder}`,
                borderRadius: 16, padding: "4px 10px",
                fontSize: 12, fontWeight: c.sel ? 700 : 400,
                color: C.posText, whiteSpace: "nowrap",
              }}>
                {c.label}
              </div>
            ))}
          </div>

          {/* Product grid */}
          <div style={{
            flex: 1, padding: "8px 10px",
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
            gap: 6, alignContent: "start",
          }}>
            <ProductCard name="Chicken Wings" price="20.00" />
            <ProductCard name="Coca Cola"     price="2.00" />
            <ProductCard name="Pepsi"         price="2.00" />
            <ProductCard name="Noodles"       price="150.00" />
          </div>
        </div>
      </div>

      {/* Phone edge reflection */}
      <div style={{
        position: "absolute", inset: 0, borderRadius: 36,
        background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 50%)",
        pointerEvents: "none",
      }} />
    </div>
  );
};

// ─── Feature card (right side) ───────────────────────────────────────────────
const FeatureCard = ({
  icon, title, desc, color, progress,
}: {
  icon: string; title: string; desc: string; color: string; progress: number;
}) => {
  const x   = interpolate(progress, [0, 1], [40, 0],  { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const opc = interpolate(progress, [0, 1], [0, 1],   { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 16,
      opacity: opc, transform: `translateX(${x}px)`,
    }}>
      {/* Icon pill */}
      <div style={{
        width: 52, height: 52, borderRadius: 14, flexShrink: 0,
        background: color + "22",
        border: `1px solid ${color}44`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 24,
      }}>
        {icon}
      </div>
      <div>
        <div style={{
          fontFamily: "'JetBrains Mono', 'Courier New', monospace",
          fontSize: 22, fontWeight: 700, color: C.text,
          marginBottom: 4,
        }}>
          {title}
        </div>
        <div style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 16, color: C.muted, lineHeight: 1.5,
        }}>
          {desc}
        </div>
      </div>
    </div>
  );
};

// ─── Main scene ───────────────────────────────────────────────────────────────
interface Scene3Props {
  durationInFrames: number;
}

export const Scene3Features: React.FC<Scene3Props> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Scene fade in/out
  const sceneOpacity = interpolate(frame, [0, 20, durationInFrames - 15, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Glow pulse behind phone (slow breathe)
  const glowScale = 1 + interpolate(frame, [0, 60, 120], [0, 0.03, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Phone spring entrance
  const phoneSpring = spring({ frame, fps, config: { stiffness: 60, damping: 14 } });
  const phoneY = interpolate(phoneSpring, [0, 1], [40, 0]);
  const phoneOpc = interpolate(phoneSpring, [0, 1], [0, 1]);

  // Feature cards staggered springs
  const featureProgress = FEATURES.map((_, i) => {
    const enterFrame = FEATURE_START + i * FEATURE_STAGGER;
    return spring({
      frame: Math.max(0, frame - enterFrame),
      fps,
      config: { stiffness: 70, damping: 16 },
    });
  });



  return (
    <div style={{
      width,
      height,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: C.bg, opacity: sceneOpacity,
      overflow: "hidden", position: "relative",
    }}>
      {/* Ambient gradient background */}
      <div style={{
        position: "absolute", inset: 0,
        background: `radial-gradient(ellipse 60% 60% at 30% 50%, ${C.accentGreen}08 0%, transparent 60%),
                     radial-gradient(ellipse 50% 50% at 70% 50%, ${C.accentBlue}06 0%, transparent 60%)`,
      }} />

      {/* Grid dot pattern */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.15 }}>
        <defs>
          <pattern id="dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill={C.dim} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>

      {/* ── Content row ── */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 80,
        position: "relative", zIndex: 2,
      }}>

        {/* ── LEFT: iPhone mockup ── */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          {/* Glow halo */}
          <div style={{
            position: "absolute",
            top: "50%", left: "50%",
            transform: `translate(-50%, -50%) scale(${glowScale})`,
            width: 500, height: 900,
            borderRadius: "50%",
            background: `radial-gradient(ellipse, ${C.accentGreen}18 0%, ${C.accentBlue}0a 50%, transparent 70%)`,
            filter: "blur(40px)",
            pointerEvents: "none",
          }} />

          <div style={{
            opacity: phoneOpc,
            transform: `translateY(${phoneY}px)`,
          }}>
            <IPhoneScreen frame={frame} />
          </div>
        </div>

        {/* SFX: Staggered whooshes for each feature card */}
        {FEATURES.map((_, i) => (
          <Audio
            key={i}
            src={staticFile("assets/sound/Whooshs/Whoosh 1.mp3")}
            startFrame={FEATURE_START + i * FEATURE_STAGGER}
            volume={0.5}
          />
        ))}

        {/* ── RIGHT: Feature list ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 28 }}>
          {/* Eyebrow */}
          <div style={{
            opacity: interpolate(frame, [10, 35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(frame, [10, 35], [10, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
          }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: C.accentGreen + "18",
              border: `1px solid ${C.accentGreen}44`,
              borderRadius: 20, padding: "5px 14px",
              marginBottom: 16,
            }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.accentGreen }} />
              <span style={{
                fontFamily: "'JetBrains Mono', 'Courier New', monospace",
                fontSize: 11, fontWeight: 600, color: C.accentGreen, letterSpacing: 1.5,
                textTransform: "uppercase",
              }}>
                Open POS — Free & Offline
              </span>
            </div>
            <div style={{
              fontFamily: "'JetBrains Mono', 'Courier New', monospace",
              fontSize: 44, fontWeight: 800, color: C.text, lineHeight: 1.15,
              marginBottom: 10,
            }}>
              Manage your business
              <br />
              <span style={{ color: C.accentGreen }}>without paying a cent.</span>
            </div>
            <div style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 17, color: C.muted, lineHeight: 1.6, maxWidth: 540,
            }}>
              Track inventory, monitor profits, and process sales — 100% offline, completely free.
            </div>
          </div>

          {/* Features */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {FEATURES.map((f, i) => (
              <FeatureCard key={f.title} {...f} progress={featureProgress[i]} />
            ))}
          </div>


        </div>
      </div>
    </div>
  );
};
