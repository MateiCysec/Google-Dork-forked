import { colors, font } from "../data/styles";

export default function ResultCard({ result, index, copiedIndex, onCopy }) {
  const isCopied = copiedIndex === index;
  const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(result.query)}`;

  return (
    <div
      style={{
        background: colors.surfaceLow,
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "10px", padding: "16px 18px", transition: "all 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(0,255,136,0.2)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)")}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px", flexWrap: "wrap", gap: "8px" }}>
        <div style={{ fontWeight: 600, fontSize: "13px", color: "#ccc" }}>
          {result.platform && <span style={{ color: colors.accentAlt, marginRight: "6px" }}>[{result.platform}]</span>}
          {result.label}
        </div>
        <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
          <button
            onClick={() => onCopy(result.query, index)}
            style={{
              background: isCopied ? "rgba(0,255,136,0.15)" : colors.surfaceMed,
              border: "1px solid", borderColor: isCopied ? "rgba(0,255,136,0.3)" : "rgba(255,255,255,0.1)",
              color: isCopied ? colors.accent : colors.muted,
              padding: "3px 10px", borderRadius: "5px", cursor: "pointer",
              fontSize: "10px", fontFamily: font, letterSpacing: "1px", transition: "all 0.2s",
            }}
          >{isCopied ? "COPIED" : "COPY"}</button>
          <a href={googleUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            <span style={{
              display: "inline-block",
              background: `linear-gradient(135deg, ${colors.accent}, #00ccaa)`,
              color: "#000", padding: "3px 10px", borderRadius: "5px",
              fontSize: "10px", fontWeight: 700, letterSpacing: "1px", cursor: "pointer",
            }}>SEARCH ↗</span>
          </a>
        </div>
      </div>

      <div style={{ color: colors.dim, fontSize: "11px", marginBottom: "8px" }}>{result.description}</div>

      <div style={{
        background: colors.codeBg, borderRadius: "6px", padding: "10px 12px",
        fontSize: "11.5px", color: colors.accent, wordBreak: "break-all",
        lineHeight: 1.5, fontFamily: font,
      }}>{result.query}</div>
    </div>
  );
}