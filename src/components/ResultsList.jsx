import { useState, useCallback } from "react";
import { CATEGORIES } from "../data/constants";
import { colors, backButton } from "../data/styles";
import ResultCard from "./ResultCard";

export default function ResultsList({ results, searchInput, category, onBack }) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = useCallback((text, index) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    });
  }, []);

  const openAll = () => {
    results.forEach((r, i) => {
      setTimeout(() => {
        window.open(`https://www.google.com/search?q=${encodeURIComponent(r.query)}`, "_blank");
      }, i * 300);
    });
  };

  const catLabel = CATEGORIES.find((c) => c.id === category)?.label;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
        <button onClick={onBack} style={backButton}
          onMouseEnter={(e) => (e.target.style.color = colors.accent)}
          onMouseLeave={(e) => (e.target.style.color = colors.dim)}
        >← NEW SEARCH</button>
        <div style={{ padding: "4px 12px", background: "rgba(0,255,136,0.08)", borderRadius: "6px", fontSize: "11px", color: colors.accent, letterSpacing: "1px" }}>
          {results.length} QUERIES GENERATED
        </div>
      </div>

      <div style={{ background: colors.accentSurface, border: `1px solid ${colors.accentBorder}`, borderRadius: "10px", padding: "14px 18px", marginBottom: "20px", fontSize: "12px", color: colors.muted }}>
        <span style={{ color: colors.accent }}>Target:</span>{" "}
        <span style={{ color: colors.text, fontWeight: 600 }}>{searchInput}</span>
        {" — "}<span style={{ color: colors.accentAlt }}>{catLabel}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {results.map((r, i) => (
          <ResultCard key={i} result={r} index={i} copiedIndex={copiedIndex} onCopy={copyToClipboard} />
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "24px" }}>
        <button onClick={openAll} style={{
          background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.3)",
          color: colors.accent, padding: "10px 28px", borderRadius: "8px",
          cursor: "pointer", fontSize: "12px", fontWeight: 700,
          letterSpacing: "2px", fontFamily: "inherit", transition: "all 0.2s",
        }}
          onMouseEnter={(e) => { e.target.style.background = "rgba(0,255,136,0.15)"; e.target.style.transform = "translateY(-1px)"; }}
          onMouseLeave={(e) => { e.target.style.background = "rgba(0,255,136,0.08)"; e.target.style.transform = "translateY(0)"; }}
        >OPEN ALL IN GOOGLE ({results.length})</button>
      </div>
    </div>
  );
}