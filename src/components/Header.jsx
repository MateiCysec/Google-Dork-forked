import { useState } from "react";
import { colors, badge, heading } from "../data/styles";

const TIPS = [
  { strong: "Combine categories:", text: "Search a name, then use discovered usernames/emails as follow-up searches." },
  { strong: "Use cached results:", text: "Append cache: to find removed content Google still has indexed." },
  { strong: "Time-bound searches:", text: "Use Google's \"Tools → Any time\" to narrow results by date range." },
  { strong: "Cross-platform pivot:", text: "A username on one platform often works on others. Check all 12+ platforms." },
  { strong: "Complement with tools:", text: "Use Sherlock, Holehe, theHarvester, Maltego, or SpiderFoot alongside this." },
  { strong: "Check archives:", text: "Use web.archive.org for deleted pages and historical snapshots." },
  { strong: "Image reverse search:", text: "Use Google Lens, TinEye, Yandex Images, or PimEyes for facial/image OSINT." },
];

export default function Header() {
  const [showTips, setShowTips] = useState(false);

  return (
    <>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <div style={badge}>OSINT TOOLKIT</div>
        <h1 style={heading}>DorkSearch Pro</h1>
        <p style={{ color: "#666", fontSize: "13px", maxWidth: "500px", margin: "0 auto", lineHeight: 1.6 }}>
          Category-based Google Dork generator with automatic query building, format variations, and social media enumeration.
        </p>
      </div>

      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <button
          onClick={() => setShowTips(!showTips)}
          style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.1)", color: "#888", padding: "6px 16px", borderRadius: "6px", cursor: "pointer", fontSize: "12px", letterSpacing: "1px", transition: "all 0.2s" }}
          onMouseEnter={(e) => { e.target.style.borderColor = colors.borderHover; e.target.style.color = colors.accent; }}
          onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.color = "#888"; }}
        >
          {showTips ? "▾ HIDE" : "▸ SHOW"} OSINT TIPS
        </button>
      </div>

      {showTips && (
        <div style={{ background: colors.accentSurface, border: `1px solid ${colors.accentBorder}`, borderRadius: "12px", padding: "20px 24px", marginBottom: "32px", fontSize: "12.5px", lineHeight: 1.7, color: "#aaa" }}>
          <div style={{ color: colors.accent, fontWeight: 600, marginBottom: "10px", fontSize: "13px" }}>⚡ Tips for Effective OSINT in 2026</div>
          <div style={{ display: "grid", gap: "8px" }}>
            {TIPS.map((tip, i) => (
              <div key={i}>
                <span style={{ color: colors.accentAlt }}>→</span>{" "}
                <strong style={{ color: "#ccc" }}>{tip.strong}</strong> {tip.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}