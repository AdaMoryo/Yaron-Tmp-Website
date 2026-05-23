import { useState, useEffect, useRef, useCallback } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from "chart.js";
import { useThemeContext } from "../theme";
import MetricsRow from "../components/MetricsRow";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

// ─── Types ───────────────────────────────────────────────────────────────────
type BriCategory = "talkability" | "emotion" | "engagement";
type BriTab = "map" | "overview" | "engagement" | "emotion" | "talkability";

interface CategoryData {
  label: string;
  score: number;
  trend: number[];
  insight: { title: string; body: string };
  description: string;
}

interface BrandPeriodData {
  x: number;
  y: number;
  score: number;
  sov: number;
  emo: number;
}

interface PeriodInsight {
  brand: string;
  color: string;
  text: string;
}

interface Period {
  label: string;
  brands: BrandPeriodData[];
  ins: PeriodInsight[];
}

// ─── Map Data ────────────────────────────────────────────────────────────────
const BRANDS = [
  { name: "דיסקונט", abbr: "DIS", color: "#FF6B00", highlight: true },
  { name: "הפועלים", abbr: "POA", color: "#4A6FA5" },
  { name: "לאומי", abbr: "LEU", color: "#27AE60" },
  { name: "מזרחי", abbr: "MIZ", color: "#888" },
  { name: "One Zero", abbr: "ONE", color: "#8E44AD" },
  { name: "Pepper", abbr: "PEP", color: "#E8622A" },
];

const PERIODS: Period[] = [
  {label:'Q1 2023',brands:[
    {x:42,y:52,score:62,sov:24,emo:54},
    {x:36,y:38,score:74,sov:28,emo:60},
    {x:30,y:42,score:70,sov:24,emo:56},
    {x:25,y:62,score:60,sov:12,emo:48},
    {x:68,y:72,score:48,sov:3,emo:62},
    {x:76,y:78,score:42,sov:2,emo:66}
  ],ins:[
    {brand:'דיסקונט',color:'#FF6B00',text:'ממוקם במרכז — טרם בידל את עצמו כמותג דיגיטלי'},
    {brand:'הפועלים',color:'#4A6FA5',text:'מוביל השוק — נתפס כפרימיום ומסורתי'},
    {brand:'One Zero',color:'#8E44AD',text:'כניסה לשוק — דיגיטלי אך עדיין עממי'}
  ]},
  {label:'Q3 2023',brands:[
    {x:48,y:48,score:66,sov:26,emo:57},
    {x:35,y:36,score:75,sov:27,emo:61},
    {x:31,y:40,score:71,sov:23,emo:57},
    {x:26,y:61,score:61,sov:12,emo:49},
    {x:70,y:70,score:52,sov:4,emo:64},
    {x:78,y:76,score:44,sov:2,emo:68}
  ],ins:[
    {brand:'דיסקונט',color:'#FF6B00',text:'תנועה לכיוון דיגיטלי — קמפיין Digital Banking מתחיל'},
    {brand:'Pepper',color:'#E8622A',text:'צובר מומנטום — פלטפורמה דיגיטלית צעירה'},
    {brand:'לאומי',color:'#27AE60',text:'יציב — מותג פרימיום מוכר'}
  ]},
  {label:'Q1 2024',brands:[
    {x:54,y:44,score:70,sov:28,emo:60},
    {x:35,y:35,score:76,sov:27,emo:62},
    {x:32,y:39,score:72,sov:23,emo:58},
    {x:26,y:60,score:62,sov:13,emo:50},
    {x:72,y:67,score:56,sov:5,emo:66},
    {x:79,y:73,score:47,sov:3,emo:70}
  ],ins:[
    {brand:'דיסקונט',color:'#FF6B00',text:'עלייה ברורה בציר הדיגיטלי — פרסומות ואפליקציה מחודשת'},
    {brand:'One Zero',color:'#8E44AD',text:'מתחזק — כניסה לשוק הפרימיום הדיגיטלי'},
    {brand:'הפועלים',color:'#4A6FA5',text:'נשאר מוביל אך מאותגר בחזית הדיגיטלית'}
  ]},
  {label:'Q3 2024',brands:[
    {x:58,y:40,score:74,sov:29,emo:63},
    {x:36,y:34,score:77,sov:26,emo:62},
    {x:33,y:38,score:73,sov:22,emo:59},
    {x:27,y:59,score:63,sov:13,emo:51},
    {x:74,y:64,score:60,sov:6,emo:68},
    {x:80,y:70,score:50,sov:3,emo:72}
  ],ins:[
    {brand:'דיסקונט',color:'#FF6B00',text:'דיסקונט בריבוע הפרימיום הדיגיטלי — מובהק'},
    {brand:'Pepper',color:'#E8622A',text:'מתבגר — עולה לכיוון פרימיום דיגיטלי'},
    {brand:'מזרחי',color:'#888',text:'מחזיק עמדה — בסיס לקוחות נאמן אך מיצוב ישן'}
  ]},
  {label:'Q1 2025',brands:[
    {x:60,y:38,score:78,sov:31,emo:66},
    {x:37,y:33,score:78,sov:27,emo:62},
    {x:33,y:38,score:73,sov:22,emo:59},
    {x:27,y:58,score:64,sov:13,emo:52},
    {x:75,y:62,score:63,sov:7,emo:69},
    {x:81,y:68,score:52,sov:4,emo:73}
  ],ins:[
    {brand:'דיסקונט',color:'#FF6B00',text:'קרוב להשוות את הפועלים ב-Brand Score — מיצוב פרימיום דיגיטלי'},
    {brand:'One Zero',color:'#8E44AD',text:'הופך לשחקן משמעותי — מושך לקוחות צעירים'},
    {brand:'הפועלים',color:'#4A6FA5',text:'עדיין מוביל אך מרווח מצטמצם'}
  ]},
  {label:'Q2 2025',brands:[
    {x:62,y:36,score:82,sov:32,emo:68},
    {x:37,y:32,score:78,sov:27,emo:62},
    {x:32,y:38,score:73,sov:22,emo:59},
    {x:27,y:58,score:64,sov:13,emo:52},
    {x:76,y:60,score:65,sov:8,emo:70},
    {x:82,y:66,score:54,sov:4,emo:74}
  ],ins:[
    {brand:'דיסקונט',color:'#FF6B00',text:'מוביל הריבוע הדיגיטלי·פרימיום — שיא Brand Score'},
    {brand:'Pepper',color:'#E8622A',text:'מתחזק בפרימיום דיגיטלי — מאיים על One Zero'},
    {brand:'הפועלים',color:'#4A6FA5',text:'שומר על פרימיום מסורתי — אך הפער הדיגיטלי גדל'}
  ]}
];

// ─── Overview Data ───────────────────────────────────────────────────────────
const categoryData: Record<BriCategory, CategoryData> = {
  talkability: {
    label: "Talkability",
    score: 82,
    trend: [72, 74, 76, 78, 80, 82],
    insight: {
      title: "Talkability חזק",
      body: "המותג מוזכר ב-82% מהשיחות הענפיות — שיא מזה שנה. קמפיין Digital Banking מוביל את המגמה.",
    },
    description: "How much your brand is being talked about across media channels.",
  },
  emotion: {
    label: "Emotion",
    score: 68,
    trend: [55, 58, 60, 63, 65, 68],
    insight: {
      title: "Emotion — הזדמנות לשיפור",
      body: "ציון 68 מצביע על פוטנציאל. מומלץ לחזק נרטיב אמוציונלי בסיקור הטלוויזיוני.",
    },
    description: "The emotional resonance your brand creates in public discourse.",
  },
  engagement: {
    label: "Engagement",
    score: 7.4,
    trend: [5.1, 5.8, 6.2, 6.5, 7.0, 7.4],
    insight: {
      title: "Engagement עולה",
      body: "שיעור המעורבות עלה ב-12% ברבעון האחרון. תוכן וידאו מניב את האינטראקציה הגבוהה ביותר.",
    },
    description: "How actively audiences interact with your brand content.",
  },
};

// ─── Map Sub-Component ───────────────────────────────────────────────────────
function BrandMap() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [tooltip, setTooltip] = useState<{
    visible: boolean;
    x: number;
    y: number;
    brandIdx: number;
  }>({ visible: false, x: 0, y: 0, brandIdx: 0 });
  const mapBoxRef = useRef<HTMLDivElement>(null);

  const scoreToSize = (s: number) => Math.round(28 + s * 0.28);

  const goTo = useCallback((idx: number) => {
    setCurrent(idx);
  }, []);

  const stopPlay = useCallback(() => {
    setPlaying(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (current >= PERIODS.length - 1) {
      // Use a microtask to avoid synchronous setState in effect body
      timerRef.current = setTimeout(() => {
        setPlaying(false);
      }, 0);
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }
    timerRef.current = setTimeout(() => {
      setCurrent((c) => c + 1);
    }, 1400);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [playing, current]);

  const startPlay = () => {
    setPlaying(true);
    if (current === PERIODS.length - 1) setCurrent(0);
    else setCurrent((c) => c + 1);
  };

  const togglePlay = () => {
    if (playing) stopPlay();
    else startPlay();
  };

  const handleBrandHover = (e: React.MouseEvent, idx: number) => {
    if (!mapBoxRef.current) return;
    const rect = mapBoxRef.current.getBoundingClientRect();
    let x = e.clientX - rect.left + 12;
    const y = e.clientY - rect.top + 12;
    if (x + 170 > rect.width) x = e.clientX - rect.left - 180;
    setTooltip({ visible: true, x, y, brandIdx: idx });
  };

  const period = PERIODS[current];

  // Build trail paths
  const trails = BRANDS.map((_, i) => {
    if (current === 0) return null;
    const pts: string[] = [];
    for (let t = 0; t <= current; t++) {
      const b = PERIODS[t].brands[i];
      pts.push(`${b.x},${b.y * 0.85 + 5}`);
    }
    return pts.join(" ");
  });

  return (
    <>
      {/* Controls */}
      <div className="bri-controls">
        <button className="bri-play-btn" onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
          {playing ? (
            <svg viewBox="0 0 24 24" width="14" height="14" fill="white">
              <rect x="6" y="5" width="4" height="14" />
              <rect x="14" y="5" width="4" height="14" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="14" height="14" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <div className="bri-period-label">{period.label}</div>
        <div className="bri-timeline">
          {PERIODS.map((p, i) => (
            <div
              key={p.label}
              className={`bri-tq${i === current ? " active" : ""}`}
              onClick={() => { goTo(i); stopPlay(); }}
            >
              {p.label}
            </div>
          ))}
        </div>
      </div>

      {/* Map Area */}
      <div className="bri-map-area">
        <div className="bri-map-box" ref={mapBoxRef}>
          {/* Quadrant labels */}
          <div className="bri-quadrant-label" style={{ top: "8%", left: "6%", color: "#4A6FA5" }}>מסורתי · פרימיום</div>
          <div className="bri-quadrant-label" style={{ top: "8%", right: "6%", color: "#27AE60" }}>דיגיטלי · פרימיום</div>
          <div className="bri-quadrant-label" style={{ bottom: "18%", left: "6%", color: "#888" }}>מסורתי · עממי</div>
          <div className="bri-quadrant-label" style={{ bottom: "18%", right: "6%", color: "#FF6B00" }}>דיגיטלי · עממי</div>

          <div className="bri-axis-line-h" />
          <div className="bri-axis-line-v" />

          <div className="bri-axis-lbl" style={{ bottom: "6%", left: "8px" }}>◀ מסורתי</div>
          <div className="bri-axis-lbl" style={{ bottom: "6%", right: "8px" }}>דיגיטלי ▶</div>
          <div className="bri-axis-lbl" style={{ top: "8px", left: "50%", transform: "translateX(-50%)" }}>▲ פרימיום</div>
          <div className="bri-axis-lbl" style={{ bottom: "14%", left: "50%", transform: "translateX(-50%)" }}>▼ עממי</div>

          {/* Trails SVG */}
          <svg className="bri-trail-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            {trails.map((pts, i) =>
              pts ? (
                <g key={i}>
                  <polyline
                    points={pts}
                    fill="none"
                    stroke={BRANDS[i].color}
                    strokeWidth={i === 0 ? "0.6" : "0.4"}
                    strokeDasharray="1.5 1"
                    opacity={i === 0 ? 0.7 : 0.35}
                  />
                  <circle
                    cx={PERIODS[0].brands[i].x}
                    cy={PERIODS[0].brands[i].y * 0.85 + 5}
                    r="1.2"
                    fill={BRANDS[i].color}
                    opacity={0.5}
                  />
                </g>
              ) : null
            )}
          </svg>

          {/* Brand circles */}
          {period.brands.map((b, i) => {
            const sz = scoreToSize(b.score);
            return (
              <div
                key={i}
                className="bri-brand"
                style={{ left: `${b.x}%`, top: `${b.y * 0.85 + 5}%` }}
                onMouseEnter={(e) => handleBrandHover(e, i)}
                onMouseLeave={() => setTooltip((t) => ({ ...t, visible: false }))}
              >
                <div
                  className="bri-brand-circle"
                  style={{
                    background: BRANDS[i].color,
                    width: sz,
                    height: sz,
                    fontSize: sz < 34 ? "9px" : "10px",
                    border: BRANDS[i].highlight ? "3px solid white" : undefined,
                  }}
                >
                  {BRANDS[i].abbr}
                </div>
                <div
                  className="bri-brand-label"
                  style={{
                    color: BRANDS[i].highlight ? BRANDS[i].color : undefined,
                    fontWeight: BRANDS[i].highlight ? 700 : undefined,
                  }}
                >
                  {BRANDS[i].name}
                </div>
              </div>
            );
          })}

          {/* Tooltip */}
          {tooltip.visible && (
            <div className="bri-tip" style={{ left: tooltip.x, top: tooltip.y }}>
              <div className="bri-tip-name">{BRANDS[tooltip.brandIdx].name}</div>
              <div className="bri-tip-row"><span>Brand Score</span><span className="bri-tip-val">{period.brands[tooltip.brandIdx].score}</span></div>
              <div className="bri-tip-row"><span>SOV</span><span className="bri-tip-val">{period.brands[tooltip.brandIdx].sov}%</span></div>
              <div className="bri-tip-row"><span>Emotion</span><span className="bri-tip-val">{period.brands[tooltip.brandIdx].emo}</span></div>
            </div>
          )}
        </div>

        {/* Insights row */}
        <div className="bri-insights-row">
          {period.ins.map((ins, i) => (
            <div key={i} className="bri-ins-card">
              <div className="bri-ins-brand" style={{ color: ins.color }}>{ins.brand}</div>
              <div className="bri-ins-text">{ins.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="bri-legend">
        {BRANDS.map((b) => (
          <div key={b.name} className="bri-leg">
            <div className="bri-leg-dot" style={{ background: b.color }} />
            {b.name}
          </div>
        ))}
        <div style={{ marginLeft: "auto", fontSize: "10px", color: "var(--color-text-tertiary)" }}>
          גודל עיגול = Brand Score · ∘ = נקודת מוצא
        </div>
      </div>
    </>
  );
}

// ─── Overview Sub-Component ──────────────────────────────────────────────────
function BriOverview() {
  const [activeCategory, setActiveCategory] = useState<BriCategory>("talkability");
  const { accentColor, accentColorLight, accentColorMedium, colors } = useThemeContext();

  const active = categoryData[activeCategory];

  const chartData = {
    labels: ["Q1 24", "Q2 24", "Q3 24", "Q4 24", "Q1 25", "Q2 25"],
    datasets: [
      {
        label: active.label,
        data: active.trend,
        borderColor: accentColor,
        backgroundColor: accentColorLight,
        borderWidth: 2.5,
        pointBackgroundColor: accentColor,
        pointRadius: 4,
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: colors.textTertiary, font: { size: 9 } } },
      y: { grid: { color: colors.gridLine }, ticks: { color: colors.textTertiary, font: { size: 9 } }, min: 0, max: 100 },
    },
  };

  const combinedScore = (
    (categoryData.talkability.score + categoryData.emotion.score + categoryData.engagement.score * 10) / 3
  ).toFixed(1);

  return (
    <div className="grid-2col">
      {/* Left column */}
      <div className="grid-col">
        <div className="col-label">Brand Reputation Score</div>
        <div className="score-big">{combinedScore}</div>
        <div className="score-sub">מתוך 100 · עלייה של 4.2 מהרבעון הקודם</div>

        <div className="kpi-row">
          {(Object.keys(categoryData) as BriCategory[]).map((key) => {
            const cat = categoryData[key];
            const isActive = activeCategory === key;
            return (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className="kpi"
                style={{
                  border: isActive ? `2px solid ${accentColor}` : "1px solid var(--color-border-tertiary)",
                  background: isActive ? accentColorLight : "var(--color-background-secondary)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <div className="kpi-val" style={{ color: isActive ? accentColor : "var(--color-text-primary)" }}>
                  {cat.score} <span style={{ fontSize: "10px", color: accentColor }}>▲</span>
                </div>
                <div className="kpi-lbl">{cat.label}</div>
              </button>
            );
          })}
        </div>

        <div className="col-label" style={{ marginTop: "16px" }}>תובנות AI</div>
        <div className="insight">
          <div className="insight-title">{active.insight.title}</div>
          <div className="insight-body">{active.insight.body}</div>
        </div>
      </div>

      {/* Right column */}
      <div className="grid-col">
        <div className="col-label">{active.label} — Trend</div>
        <div style={{
          fontSize: "36px",
          fontWeight: 300,
          color: accentColor,
          fontFamily: "'Arial Narrow', Arial, sans-serif",
          marginBottom: "4px",
        }}>
          {active.score}
        </div>
        <div style={{ fontSize: "11px", color: "var(--color-text-tertiary)", marginBottom: "16px" }}>
          {active.description}
        </div>

        <div style={{ height: "200px", position: "relative", marginBottom: "20px" }}>
          <Line data={chartData} options={chartOptions} />
        </div>

        <div className="col-label">Summary</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
          {(Object.keys(categoryData) as BriCategory[]).map((key) => {
            const cat = categoryData[key];
            const isCurrent = activeCategory === key;
            return (
              <div key={key} style={{
                padding: "10px",
                borderRadius: "8px",
                background: isCurrent ? accentColorLight : "var(--color-background-secondary)",
                border: isCurrent ? `1px solid ${accentColorMedium}` : "1px solid var(--color-border-tertiary)",
                textAlign: "center",
              }}>
                <div style={{
                  fontSize: "20px",
                  fontWeight: 400,
                  color: isCurrent ? accentColor : "var(--color-text-primary)",
                  fontFamily: "'Arial Narrow', Arial, sans-serif",
                }}>
                  {cat.score}
                </div>
                <div style={{
                  fontSize: "8px",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "var(--color-text-tertiary)",
                  marginTop: "2px",
                }}>
                  {cat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page Component ─────────────────────────────────────────────────────
export default function BriPage() {
  const [activeTab, setActiveTab] = useState<BriTab>("map");
  const { accentColor } = useThemeContext();

  const metrics = [
    { label: "Engagement", value: "6.4", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Engagement", description: "שיעור מעורבות ממוצע — לייקים, שיתופים ותגובות ביחס לחשיפה.", details: [{ label: "חודש קודם", value: "5.8" }, { label: "שינוי", value: "+10%" }] } },
    { label: "Share of Voice", value: "31.7", arrow: "▲", color: accentColor, priority: "high" as const, tooltip: { title: "Share of Voice", description: "נתח הקול של המותג מתוך כלל השיח בקטגוריה.", details: [{ label: "מתחרה #1", value: "28.4%" }, { label: "מתחרה #2", value: "22.1%" }] } },
    { label: "Brand Score", value: "82", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Brand Score", description: "ציון מותגי כולל המשקלל מודעות, העדפה ונאמנות.", details: [{ label: "מודעות", value: "88" }, { label: "העדפה", value: "76" }] } },
    { label: "Emotion", value: "68", arrow: "▲", color: accentColor, priority: "low" as const, tooltip: { title: "Emotion", description: "מדד רגשי — מודד את עוצמת הרגש שהמותג מעורר בקהל.", details: [{ label: "חיובי", value: "52%" }, { label: "ניטרלי", value: "38%" }] } },
    { label: "Talkability", value: "82", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Talkability", description: "מדד הדיבוריות — כמה אנשים מדברים על המותג באופן אורגני.", details: [{ label: "אורגני", value: "74%" }, { label: "ממומן", value: "26%" }] } },
    { label: "GRP", value: "4.8K", arrow: "▲", color: accentColor, priority: "low" as const, tooltip: { title: "GRP", description: "Gross Rating Points — סך נקודות הדירוג המצטברות בקמפיינים.", details: [{ label: "TV", value: "2.1K" }, { label: "Digital", value: "2.7K" }] } },
    { label: "Sentiment", value: "91", arrow: "▲", color: accentColor, priority: "high" as const, tooltip: { title: "Sentiment", description: "ציון סנטימנט כולל מבוסס ניתוח שפה טבעית.", details: [{ label: "חיובי", value: "78%" }, { label: "ניטרלי", value: "16%" }, { label: "שלילי", value: "6%" }] } },
    { label: "Overall Index", value: "74", arrow: "▲", color: "rgba(255,255,255,.8)", highlight: true, tooltip: { title: "Overall Index", description: "מדד BRI כולל — משקלל את כל הפרמטרים למדד אחד.", details: [{ label: "חודש קודם", value: "69" }, { label: "שינוי", value: "+5" }, { label: "יעד", value: "80" }] } },
  ];

  const tabs: { key: BriTab; label: string }[] = [
    { key: "map", label: "מפה תפיסתית" },
    { key: "overview", label: "סקירה" },
    { key: "engagement", label: "Engagement" },
    { key: "emotion", label: "Emotion" },
    { key: "talkability", label: "Talkability" },
  ];

  return (
    <div>
      <MetricsRow metrics={metrics} />

      {/* Main panel */}
      <div className="panel">
        {/* Tabs */}
        <div className="tab-row">
          {tabs.map((t) => (
            <div
              key={t.key}
              className={`tab${activeTab === t.key ? " active" : ""}`}
              onClick={() => setActiveTab(t.key)}
            >
              {t.label}
            </div>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === "map" && <BrandMap />}
        {activeTab === "overview" && <BriOverview />}
        {activeTab === "engagement" && <BriOverview />}
        {activeTab === "emotion" && <BriOverview />}
        {activeTab === "talkability" && <BriOverview />}
      </div>
    </div>
  );
}
