export const colors = {
  bg: "#0a0a0f",
  text: "#e0e0e8",
  muted: "#888",
  dim: "#555",
  dimmer: "#444",
  dimmest: "#333",
  accent: "#00ff88",
  accentAlt: "#00ccff",
  accentPurple: "#8855ff",
  border: "rgba(255,255,255,0.08)",
  borderHover: "rgba(0,255,136,0.4)",
  surfaceLow: "rgba(255,255,255,0.02)",
  surfaceMed: "rgba(255,255,255,0.05)",
  accentSurface: "rgba(0,255,136,0.04)",
  accentBorder: "rgba(0,255,136,0.15)",
  codeBg: "rgba(0,0,0,0.3)",
};

export const font = "'JetBrains Mono', 'Fira Code', 'SF Mono', monospace";

export const pageWrapper = {
  minHeight: "100vh",
  background: colors.bg,
  color: colors.text,
  fontFamily: font,
  padding: 0,
  position: "relative",
  overflow: "hidden",
};

export const gridOverlay = {
  position: "fixed", inset: 0, zIndex: 0,
  backgroundImage: `
    linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)
  `,
  backgroundSize: "40px 40px",
  pointerEvents: "none",
};

export const glowOrb = {
  position: "fixed", top: "-200px", right: "-200px",
  width: "600px", height: "600px", borderRadius: "50%",
  background: "radial-gradient(circle, rgba(0,255,136,0.08) 0%, transparent 70%)",
  pointerEvents: "none", zIndex: 0,
};

export const container = {
  position: "relative", zIndex: 1,
  maxWidth: "900px", margin: "0 auto", padding: "32px 20px",
};

export const badge = {
  display: "inline-block", padding: "4px 14px",
  border: "1px solid rgba(0,255,136,0.3)", borderRadius: "20px",
  fontSize: "11px", color: colors.accent,
  letterSpacing: "3px", textTransform: "uppercase", marginBottom: "16px",
};

export const heading = {
  fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 700, margin: "8px 0",
  background: `linear-gradient(135deg, ${colors.accent} 0%, ${colors.accentAlt} 50%, ${colors.accentPurple} 100%)`,
  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
  letterSpacing: "-1px",
};

export const backButton = {
  background: "transparent", border: "none", color: colors.dim,
  cursor: "pointer", fontSize: "12px", padding: "4px 0", letterSpacing: "1px",
};

export const footer = {
  marginTop: "48px", paddingTop: "20px",
  borderTop: "1px solid rgba(255,255,255,0.04)",
  textAlign: "center", fontSize: "10px", color: colors.dimmest,
  letterSpacing: "1px", lineHeight: 1.8,
};