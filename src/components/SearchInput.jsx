import { useRef, useEffect } from "react";
import { CATEGORIES } from "../data/constants";
import { colors, backButton } from "../data/styles";

export default function SearchInput({ category, value, onChange, onSearch, onBack }) {
  const inputRef = useRef(null);
  const cat = CATEGORIES.find((c) => c.id === category);

  useEffect(() => { inputRef.current?.focus(); }, [category]);

  return (
    <div>
      <button onClick={onBack} style={backButton}
        onMouseEnter={(e) => (e.target.style.color = colors.accent)}
        onMouseLeave={(e) => (e.target.style.color = colors.dim)}
      >← BACK TO CATEGORIES</button>

      <div style={{ background: colors.surfaceLow, border: `1px solid ${colors.border}`, borderRadius: "16px", padding: "32px", marginTop: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <span style={{ fontSize: "28px" }}>{cat?.icon}</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: "18px" }}>{cat?.label}</div>
            <div style={{ color: colors.dim, fontSize: "12px" }}>Enter your search target below</div>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSearch()}
            placeholder={cat?.placeholder}
            style={{
              width: "100%", padding: "14px 18px", paddingRight: "120px",
              background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px", color: colors.text, fontSize: "14px",
              fontFamily: "inherit", outline: "none", boxSizing: "border-box",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(0,255,136,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
          />
          <button
            onClick={onSearch}
            disabled={!value.trim()}
            style={{
              position: "absolute", right: "6px", top: "50%", transform: "translateY(-50%)",
              background: value.trim() ? `linear-gradient(135deg, ${colors.accent}, #00ccaa)` : colors.surfaceMed,
              border: "none", color: value.trim() ? "#000" : "#444",
              padding: "8px 20px", borderRadius: "8px",
              cursor: value.trim() ? "pointer" : "default",
              fontWeight: 700, fontSize: "12px", letterSpacing: "1px",
              fontFamily: "inherit", transition: "all 0.2s",
            }}
          >GENERATE</button>
        </div>

        <div style={{ marginTop: "14px", color: colors.dimmer, fontSize: "11px", lineHeight: 1.6 }}>
          {cat?.hint}
        </div>
      </div>
    </div>
  );
}