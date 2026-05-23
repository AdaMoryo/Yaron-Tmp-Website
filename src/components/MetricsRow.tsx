import { useState, useMemo, useRef, useEffect } from "react";
import { useThemeContext } from "../theme";

export interface MetricTooltipData {
  title: string;
  description: string;
  details?: { label: string; value: string }[];
}

/** Priority determines the shade intensity:
 *  - "low" = very light (not urgent)
 *  - "medium" = half white / half accent (important)
 *  - "high" = full accent color (urgent)
 */
export type MetricPriority = "low" | "medium" | "high";

export interface Metric {
  label: string;
  value: string;
  arrow?: string;
  color?: string;
  highlight?: boolean;
  priority?: MetricPriority;
  tooltip?: MetricTooltipData;
}

interface MetricsRowProps {
  metrics: Metric[];
}

/**
 * Generate a shade based on priority level.
 * - low: very light (20% accent, 80% white)
 * - medium: half (50% accent, 50% white)
 * - high / highlight: full accent color
 */
function getShadeForPriority(hexColor: string, priority: MetricPriority): string {
  if (priority === "high") return hexColor;

  // "low" priority = white (0% of accent)
  if (priority === "low") return "#ffffff";

  const hex = hexColor.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  // "medium" = 50% accent, 50% white
  const factor = 0.50;
  const nr = Math.round(r * factor + 255 * (1 - factor));
  const ng = Math.round(g * factor + 255 * (1 - factor));
  const nb = Math.round(b * factor + 255 * (1 - factor));
  return `rgb(${nr}, ${ng}, ${nb})`;
}

function generateShades(hexColor: string, metrics: Metric[]): string[] {
  return metrics.map((m) => {
    // Overall Index (highlight) = white background (border handled separately)
    if (m.highlight) return "#ffffff";
    const priority = m.priority || "medium";
    if (priority === "low") return "#ffffff"; // 0%
    if (priority === "high") {
      // 75% accent, 25% white
      const hex = hexColor.replace("#", "");
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      const nr = Math.round(r * 0.75 + 255 * 0.25);
      const ng = Math.round(g * 0.75 + 255 * 0.25);
      const nb = Math.round(b * 0.75 + 255 * 0.25);
      return `rgb(${nr}, ${ng}, ${nb})`;
    }
    // medium = 50%
    return getShadeForPriority(hexColor, priority);
  });
}

export default function MetricsRow({ metrics }: MetricsRowProps) {
  const { accentColor } = useThemeContext();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [arrowLeft, setArrowLeft] = useState<number | null>(null);

  // Default to "Overall Index" open
  const defaultIndex = metrics.findIndex(
    (m) => m.highlight || m.label.toLowerCase().includes("overall")
  );

  const [activeIndex, setActiveIndex] = useState<number | null>(
    defaultIndex >= 0 ? defaultIndex : metrics.length - 1
  );
  const [isClosing, setIsClosing] = useState(false);

  const shades = useMemo(
    () => generateShades(accentColor, metrics),
    [accentColor, metrics]
  );

  // The bubble is only visible when a card is actively selected (clicked)
  const visibleIndex = activeIndex;

  useEffect(() => {
    if (visibleIndex === null || !wrapperRef.current) {
      setArrowLeft(null);
      return;
    }
    const card = cardRefs.current[visibleIndex];
    if (!card || !wrapperRef.current) return;

    const wrapperRect = wrapperRef.current.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const center = cardRect.left + cardRect.width / 2 - wrapperRect.left;
    setArrowLeft(center);
  }, [visibleIndex]);

  function handleCardClick(i: number) {
    if (isClosing) return; // Don't interrupt an ongoing close animation
    if (activeIndex === i) {
      handleClose();
    } else {
      setActiveIndex(i);
    }
  }

  function handleClose() {
    setIsClosing(true);
    setTimeout(() => {
      setActiveIndex(null);
      setIsClosing(false);
    }, 200);
  }

  const visibleMetric = visibleIndex !== null ? metrics[visibleIndex] : null;
  const visibleColor = visibleIndex !== null ? shades[visibleIndex] : null;

  return (
    <div className="metrics-wrapper" ref={wrapperRef}>
      {/* Metric cards row */}
      <div className="metrics">
        {metrics.map((m, i) => {
          const isLight = (m.priority === "low" || m.highlight) && true;
          return (
            <div
              key={m.label}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`metric-card${activeIndex === i ? " metric-active" : ""}${isLight ? " metric-light" : ""}`}
              onClick={() => handleCardClick(i)}
              style={{
                cursor: "pointer",
                background: shades[i],
                borderColor: activeIndex === i || m.highlight ? accentColor : isLight ? "var(--color-border-tertiary)" : "transparent",
              }}
            >
              <div className="metric-num">{m.value}</div>
              {m.arrow && (
                <div className="metric-arrow">{m.arrow}</div>
              )}
              <div className="metric-label">{m.label}</div>
            </div>
          );
        })}
      </div>

      {/* Speech bubble below the metrics */}
      {visibleMetric && visibleColor && arrowLeft !== null && (
        <div
          className={`metric-speech-bubble${(visibleMetric.priority === "low" || visibleMetric.highlight) ? " metric-speech-light" : ""}${isClosing ? " metric-speech-closing" : ""}`}
          style={{
            background: visibleColor,
            borderColor: visibleMetric.highlight ? accentColor : undefined,
          }}
        >
          <div
            className="metric-speech-arrow"
            style={{
              background: visibleColor,
              left: `${arrowLeft}px`,
              transition: "left 0.3s ease",
              borderLeft: visibleMetric.highlight ? `2px solid ${accentColor}` : undefined,
              borderTop: visibleMetric.highlight ? `2px solid ${accentColor}` : undefined,
            }}
          />
          <button className="metric-speech-close" onClick={handleClose}>
            ×
          </button>
          {/* Breadcrumb */}
          <div className="metric-speech-breadcrumb">
            Monitor · <span style={{ color: accentColor }}>{visibleMetric.label}</span>
          </div>
          {/* Title */}
          <div className="metric-speech-heading">
            {visibleMetric.tooltip?.title || visibleMetric.label} — ניתוח מעמיק
          </div>
          {/* Subtitle */}
          <div className="metric-speech-sub">
            {visibleMetric.tooltip?.description || `${visibleMetric.label} — ${visibleMetric.value}`}
          </div>
          {/* Detail cards */}
          {visibleMetric.tooltip?.details && visibleMetric.tooltip.details.length > 0 && (
            <div className="metric-speech-cards">
              {visibleMetric.tooltip.details.map((d, idx) => (
                <div
                  key={d.label}
                  className="metric-speech-card"
                  style={{
                    borderLeft: `3px solid ${idx === 0 ? accentColor : "var(--color-border-tertiary)"}`,
                  }}
                >
                  <div className="metric-speech-card-value">{d.value}</div>
                  <div className="metric-speech-card-label">{d.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
