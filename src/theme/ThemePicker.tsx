import { ThemeAccent, accentColorMap, accentLabelMap } from "./colors";
import { useTheme } from "./ThemeContext";

export default function ThemePicker() {
  const { accent, setAccent, setHasChosenTheme } = useTheme();

  const handleSelect = (selected: ThemeAccent) => {
    setAccent(selected);
  };

  const handleContinue = () => {
    setHasChosenTheme(true);
  };

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "rgba(0, 0, 0, 0.4)",
      backdropFilter: "blur(8px)",
      zIndex: 9999,
    }}>
      <div style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "40px",
        maxWidth: "420px",
        width: "90%",
        textAlign: "center",
        boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
      }}>
        <h2 style={{
          fontSize: "22px",
          fontWeight: 600,
          color: "#1F2937",
          marginBottom: "8px",
        }}>
          Choose Your Theme
        </h2>
        <p style={{
          fontSize: "13px",
          color: "#6B7280",
          marginBottom: "28px",
        }}>
          Pick an accent color for your dashboard experience.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
          marginBottom: "28px",
        }}>
          {Object.values(ThemeAccent).map((themeKey) => {
            const color = accentColorMap[themeKey];
            const isSelected = accent === themeKey;
            return (
              <button
                key={themeKey}
                onClick={() => handleSelect(themeKey)}
                aria-label={`Select ${accentLabelMap[themeKey]} theme`}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                  padding: "16px 12px",
                  borderRadius: "12px",
                  border: isSelected ? `2px solid ${color}` : "2px solid #E5E7EB",
                  background: isSelected ? `${color}08` : "#FAFAFA",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <div style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: color,
                  boxShadow: isSelected ? `0 4px 12px ${color}40` : "none",
                }} />
                <span style={{
                  fontSize: "11px",
                  fontWeight: 500,
                  color: isSelected ? color : "#6B7280",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}>
                  {accentLabelMap[themeKey]}
                </span>
              </button>
            );
          })}
        </div>

        <button
          onClick={handleContinue}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            background: accentColorMap[accent],
            color: "#fff",
            fontSize: "13px",
            fontWeight: 600,
            cursor: "pointer",
            letterSpacing: "0.03em",
            transition: "opacity 0.2s",
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
