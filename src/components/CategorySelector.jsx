import { CATEGORIES } from "../data/constants";
import { colors } from "../data/styles";

export default function CategorySelector({ onSelect }) {
  return (
    <div>
      <div style={{ fontSize: "11px", letterSpacing: "2px", color: colors.dim, textTransform: "uppercase", marginBottom: "16px", textAlign: "center" }}>
        SELECT SEARCH CATEGORY
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "12px" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            style={{
              background: colors.surfaceLow, border: `1px solid ${colors.border}`,
              borderRadius: "12px", padding: "20px", cursor: "pointer",
              textAlign: "left", transition: "all 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = colors.borderHover;
              e.currentTarget.style.background = colors.accentSurface;
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = colors.border;
              e.currentTarget.style.background = colors.surfaceLow;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div style={{ fontSize: "24px", marginBottom: "10px" }}>{cat.icon}</div>
            <div style={{ fontWeight: 600, color: colors.text, fontSize: "14px", marginBottom: "6px" }}>{cat.label}</div>
            <div style={{ color: colors.dim, fontSize: "11px", lineHeight: 1.5 }}>{cat.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
}