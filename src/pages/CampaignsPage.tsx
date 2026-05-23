import { useState } from "react";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Filler,
  Tooltip,
} from "chart.js";
import { useThemeContext } from "../theme";
import MetricsRow from "../components/MetricsRow";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Filler, Tooltip);

// ─── Types ───────────────────────────────────────────────────────────────────
type AdTab = "brand-reputation" | "ad-control" | "narratives";

interface BarItem {
  label: string;
  value: string;
  width: number;
}

interface Influencer {
  name: string;
  reach: string;
  reachColor: string;
  status: string;
  statusColor: string;
}

interface NarrativeCard {
  title: string;
  badge: string;
  badgeType: "pos" | "neg" | "neu";
  meta: string;
  barWidth: number;
  barColor: string;
}

interface InfluencerMapping {
  name: string;
  meta: string;
  sentiment: string;
  sentimentColor: string;
  reach: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────
const CHART_LABELS = ["Q1 24", "Q2 24", "Q3 24", "Q4 24", "Q1 25", "Q2 25"];

const SOV_BARS: BarItem[] = [
  { label: "Digital", value: "38.2%", width: 76 },
  { label: "TV", value: "28.5%", width: 57 },
  { label: "Print", value: "18.3%", width: 37 },
  { label: "Radio", value: "15.0%", width: 30 },
];

const INFLUENCERS: Influencer[] = [
  { name: "דנה בן גל", reach: "240K", reachColor: "#27AE60", status: "✓", statusColor: "#27AE60" },
  { name: "נועם לוי", reach: "180K", reachColor: "#27AE60", status: "✓", statusColor: "#27AE60" },
  { name: "רינת אבישי", reach: "410K", reachColor: "#ADADAD", status: "?", statusColor: "#ADADAD" },
];

const NARRATIVE_CARDS: NarrativeCard[] = [
  { title: "דיגיטציה ומודרניזציה", badge: "חיובי", badgeType: "pos", meta: "1,240 אזכורים · עולה · עיתונאים, דיגיטל", barWidth: 85, barColor: "accent" },
  { title: "אמינות ויציבות פיננסית", badge: "חיובי", badgeType: "pos", meta: "890 אזכורים · יציב · אנליסטים, עיתונות", barWidth: 68, barColor: "accent" },
  { title: "עמלות ועלויות שירות", badge: "שלילי", badgeType: "neg", meta: "560 אזכורים · עולה · פורומים, סושיאל", barWidth: 44, barColor: "#E05050" },
  { title: "אחריות חברתית ESG", badge: "ניטרלי", badgeType: "neu", meta: "320 אזכורים · יציב · עיתונות, TV", barWidth: 26, barColor: "#ADADAD" },
];

const INFLUENCER_MAPPINGS: InfluencerMapping[] = [
  { name: "כלכליסט — מערכת", meta: "עיתונות · דיגיטציה", sentiment: "חיובי", sentimentColor: "accent", reach: "1.2M reach" },
  { name: "דנה בן גל", meta: "משפיענית · Finance", sentiment: "חיובי", sentimentColor: "accent", reach: "240K reach" },
  { name: "פורום \"צרכנות ישראל\"", meta: "פורום · עמלות", sentiment: "שלילי", sentimentColor: "#E05050", reach: "85K reach" },
];

// ─── Sub-Components ──────────────────────────────────────────────────────────

function BrandReputationTab() {
  const { accentColor, accentColorLight, colors } = useThemeContext();
  const [activeKpi, setActiveKpi] = useState(0);

  const kpis = [
    { value: "7.4", label: "Engagement" },
    { value: "68", label: "Emotion" },
    { value: "82", label: "Talkability" },
  ];

  const lineData = {
    labels: CHART_LABELS,
    datasets: [
      { label: "Brand", data: [16, 18, 18, 19, 20, 23], borderColor: accentColor, backgroundColor: accentColorLight, borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: accentColor, tension: 0.4, fill: true },
      { label: "Talkability", data: [72, 74, 76, 78, 80, 82], borderColor: colors.success, backgroundColor: "transparent", borderWidth: 2, pointRadius: 2, tension: 0.4, borderDash: [5, 3] },
      { label: "Emotion", data: [55, 58, 60, 63, 65, 68], borderColor: colors.info, backgroundColor: "transparent", borderWidth: 2, pointRadius: 2, tension: 0.4, borderDash: [2, 3] },
    ],
  };

  const barData = {
    labels: ["Engagement", "Emotion", "Talkability"],
    datasets: [{
      data: [7, 68, 82],
      backgroundColor: [accentColor + "cc", colors.info + "cc", colors.success + "cc"],
      borderRadius: 4,
      borderWidth: 0,
    }],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: colors.textTertiary, font: { size: 9 } } },
      y: { grid: { color: colors.gridLine }, ticks: { color: colors.textTertiary, font: { size: 9 } }, min: 0, max: 100 },
    },
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: colors.textTertiary, font: { size: 9 } } },
      y: { grid: { color: colors.gridLine }, ticks: { color: colors.textTertiary, font: { size: 9 } }, min: 0, max: 100 },
    },
  };

  return (
    <div className="grid-2col">
      <div className="grid-col">
        <div className="col-label">Brand Reputation Score</div>
        <div className="score-big">23:18</div>
        <div className="score-sub">מתוך 100 · עלייה של 4.2 מהרבעון הקודם</div>

        <div className="col-label">בחר מדד</div>
        <div className="kpi-row">
          {kpis.map((kpi, i) => (
            <button
              key={kpi.label}
              className="kpi"
              onClick={() => setActiveKpi(i)}
              style={{
                border: activeKpi === i ? `2px solid ${accentColor}` : "1px solid var(--color-border-tertiary)",
                background: activeKpi === i ? accentColor + "12" : "var(--color-background-secondary)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <div className="kpi-val" style={{ color: activeKpi === i ? accentColor : "var(--color-text-primary)" }}>
                {kpi.value}
              </div>
              <div className="kpi-lbl" style={{ color: activeKpi === i ? accentColor : undefined }}>
                {kpi.label}
              </div>
            </button>
          ))}
        </div>

        <div className="col-label">תובנות AI</div>
        <div className="insight">
          <div className="insight-title">Talkability חזק</div>
          <div className="insight-body">המותג מוזכר ב-82% מהשיחות הענפיות — שיא מזה שנה.</div>
        </div>
        <div className="insight">
          <div className="insight-title">Emotion — הזדמנות</div>
          <div className="insight-body">ציון 68 — מומלץ לחזק נרטיב אמוציונלי בסיקור הטלוויזיוני.</div>
        </div>
      </div>

      <div className="grid-col">
        <div className="col-label">מגמה רבעונית</div>
        <div style={{ height: "200px", position: "relative", marginBottom: "12px" }}>
          <Line data={lineData} options={lineOptions} />
        </div>
        <div style={{ height: "100px", position: "relative" }}>
          <Bar data={barData} options={barOptions} />
        </div>
      </div>
    </div>
  );
}

function AdControlTab() {
  const { accentColor, accentColorLight, colors } = useThemeContext();
  const [activeKpi, setActiveKpi] = useState(0);

  const kpis = [
    { value: "31.7%", label: "SOV" },
    { value: "4.8K", label: "GRP" },
    { value: "2.3M", label: "Reach" },
  ];

  const lineData = {
    labels: CHART_LABELS,
    datasets: [
      { label: "SOV", data: [26, 28, 29, 30, 31, 32], borderColor: accentColor, backgroundColor: accentColorLight, borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: accentColor, tension: 0.4, fill: true },
      { label: "GRP", data: [40, 44, 46, 50, 52, 48], borderColor: colors.info, backgroundColor: "transparent", borderWidth: 2, pointRadius: 2, tension: 0.4, borderDash: [5, 3] },
      { label: "Reach", data: [55, 58, 60, 65, 68, 70], borderColor: colors.success, backgroundColor: "transparent", borderWidth: 2, pointRadius: 2, tension: 0.4, borderDash: [2, 3] },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: colors.textTertiary, font: { size: 9 } } },
      y: { grid: { color: colors.gridLine }, ticks: { color: colors.textTertiary, font: { size: 9 } }, min: 0, max: 100 },
    },
  };

  return (
    <div className="grid-2col">
      <div className="grid-col">
        <div className="col-label">SOV לפי ערוץ</div>
        {SOV_BARS.map((bar) => (
          <div key={bar.label} className="adv-bar-row">
            <div className="adv-bar-name">
              <span>{bar.label}</span>
              <span style={{ color: accentColor, fontWeight: 500 }}>{bar.value}</span>
            </div>
            <div className="adv-bar-bg">
              <div className="adv-bar-fill" style={{ width: `${bar.width}%`, background: accentColor + "cc" }} />
            </div>
          </div>
        ))}

        <div className="col-label" style={{ marginTop: "16px" }}>KPIs</div>
        <div className="kpi-row">
          {kpis.map((kpi, i) => (
            <button
              key={kpi.label}
              className="kpi"
              onClick={() => setActiveKpi(i)}
              style={{
                border: activeKpi === i ? `2px solid ${accentColor}` : "1px solid var(--color-border-tertiary)",
                background: activeKpi === i ? accentColor + "12" : "var(--color-background-secondary)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <div className="kpi-val" style={{ color: activeKpi === i ? accentColor : "var(--color-text-primary)" }}>
                {kpi.value}
              </div>
              <div className="kpi-lbl" style={{ color: activeKpi === i ? accentColor : undefined }}>
                {kpi.label}
              </div>
            </button>
          ))}
        </div>

        <div className="col-label">תובנות AI</div>
        <div className="insight">
          <div className="insight-title">Digital מוביל</div>
          <div className="insight-body">38.2% SOV בדיגיטל — גבוה ב-6.5% מהמתחרה הקרוב ביותר.</div>
        </div>
        <div className="insight">
          <div className="insight-title">חדירת מסר חזקה</div>
          <div className="insight-body">הודעות הקמפיין חדרו ל-72% מהקהל — שיא ל-2025.</div>
        </div>
      </div>

      <div className="grid-col">
        <div className="col-label">אימפקט קמפיין ↔ רשתות</div>
        <div style={{ height: "180px", position: "relative", marginBottom: "16px" }}>
          <Line data={lineData} options={lineOptions} />
        </div>

        <div className="col-label">משפיענים מובילים</div>
        <div className="adv-inf-table">
          <div className="adv-inf-header">
            <span>משפיען</span>
            <span style={{ textAlign: "right", paddingRight: "16px" }}>Reach</span>
            <span style={{ textAlign: "right" }}>קשר</span>
          </div>
          {INFLUENCERS.map((inf) => (
            <div key={inf.name} className="adv-inf-row">
              <span>{inf.name}</span>
              <span style={{ color: inf.reachColor, paddingRight: "16px" }}>{inf.reach}</span>
              <span style={{ color: inf.statusColor }}>{inf.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NarrativeDetectionTab() {
  const { accentColor, colors } = useThemeContext();

  const resolveColor = (c: string) => (c === "accent" ? accentColor : c);

  const lineData = {
    labels: CHART_LABELS,
    datasets: [
      { label: "דיגיטציה", data: [60, 65, 68, 72, 78, 85], borderColor: accentColor, backgroundColor: accentColor + "14", borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: accentColor, tension: 0.4, fill: true },
      { label: "יציבות", data: [55, 58, 60, 63, 66, 68], borderColor: colors.info, backgroundColor: "transparent", borderWidth: 2, pointRadius: 2, tension: 0.4, borderDash: [5, 3] },
      { label: "עמלות", data: [20, 22, 25, 28, 32, 44], borderColor: colors.danger, backgroundColor: "transparent", borderWidth: 2, pointRadius: 2, tension: 0.4, borderDash: [2, 3] },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: colors.textTertiary, font: { size: 9 } } },
      y: { grid: { color: colors.gridLine }, ticks: { color: colors.textTertiary, font: { size: 9 } }, min: 0, max: 100 },
    },
  };

  const badgeStyle = (type: string): React.CSSProperties => {
    if (type === "pos") return { background: accentColor + "1A", color: accentColor };
    if (type === "neg") return { background: "rgba(224, 80, 80, 0.12)", color: "#E05050" };
    return { background: "var(--color-background-secondary)", color: "var(--color-text-tertiary)" };
  };

  return (
    <div className="grid-2col">
      <div className="grid-col">
        <div className="col-label">נרטיבים פעילים</div>
        {NARRATIVE_CARDS.map((n) => (
          <div key={n.title} className="adv-ncard">
            <div className="adv-ncard-top">
              <span className="adv-ncard-title">{n.title}</span>
              <span className="narr-badge" style={badgeStyle(n.badgeType)}>{n.badge}</span>
            </div>
            <div className="adv-ncard-meta">{n.meta}</div>
            <div className="narr-bar">
              <div className="narr-bar-fill" style={{ width: `${n.barWidth}%`, background: resolveColor(n.barColor) }} />
            </div>
          </div>
        ))}

        <div className="col-label" style={{ marginTop: "14px" }}>תובנות AI</div>
        <div className="insight">
          <div className="insight-title">נרטיב שלילי מתחזק</div>
          <div className="insight-body">נרטיב "עמלות" עלה ב-23% — מומלץ להגיב פרואקטיבית לפני שמתחזק.</div>
        </div>
      </div>

      <div className="grid-col">
        <div className="col-label">מגמת נרטיבים לאורך זמן</div>
        <div style={{ height: "180px", position: "relative", marginBottom: "16px" }}>
          <Line data={lineData} options={lineOptions} />
        </div>

        <div className="col-label">מיפוי משפיענים לפי נרטיב</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {INFLUENCER_MAPPINGS.map((inf) => (
            <div key={inf.name} className="adv-inf-mapping">
              <div>
                <div className="adv-inf-mapping-name">{inf.name}</div>
                <div className="adv-inf-mapping-meta">{inf.meta}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "11px", color: resolveColor(inf.sentimentColor) }}>{inf.sentiment}</div>
                <div style={{ fontSize: "10px", color: "var(--color-text-tertiary)" }}>{inf.reach}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


// ─── Main Page Component ─────────────────────────────────────────────────────
export default function CampaignsPage() {
  const [activeTab, setActiveTab] = useState<AdTab>("ad-control");
  const { accentColor } = useThemeContext();

  const metrics = [
    { label: "Engagement", value: "6.4", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Engagement", description: "שיעור מעורבות ממוצע — לייקים, שיתופים ותגובות.", details: [{ label: "חודש קודם", value: "5.8" }, { label: "שינוי", value: "+10%" }] } },
    { label: "Share of Voice", value: "31.7", arrow: "▲", color: accentColor, priority: "high" as const, tooltip: { title: "Share of Voice", description: "נתח הקול של המותג מתוך כלל השיח בקטגוריה.", details: [{ label: "מתחרה #1", value: "28.4%" }, { label: "מתחרה #2", value: "22.1%" }] } },
    { label: "Brand Score", value: "82", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Brand Score", description: "ציון מותגי כולל המשקלל מודעות, העדפה ונאמנות.", details: [{ label: "מודעות", value: "88" }, { label: "העדפה", value: "76" }] } },
    { label: "Emotion", value: "68", arrow: "▲", color: accentColor, priority: "low" as const, tooltip: { title: "Emotion", description: "מדד רגשי — עוצמת הרגש שהמותג מעורר בקהל.", details: [{ label: "חיובי", value: "52%" }, { label: "ניטרלי", value: "38%" }] } },
    { label: "Talkability", value: "82", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Talkability", description: "מדד הדיבוריות — כמה אנשים מדברים על המותג.", details: [{ label: "אורגני", value: "74%" }, { label: "ממומן", value: "26%" }] } },
    { label: "GRP", value: "4.8K", arrow: "▲", color: accentColor, priority: "low" as const, tooltip: { title: "GRP", description: "Gross Rating Points — סך נקודות הדירוג בקמפיינים.", details: [{ label: "TV", value: "2.1K" }, { label: "Digital", value: "2.7K" }] } },
    { label: "Sentiment", value: "91", arrow: "▲", color: accentColor, priority: "high" as const, tooltip: { title: "Sentiment", description: "ציון סנטימנט כולל מבוסס ניתוח שפה טבעית.", details: [{ label: "חיובי", value: "78%" }, { label: "שלילי", value: "6%" }] } },
    { label: "Overall Index", value: "74", arrow: "▲", color: "rgba(255,255,255,.8)", highlight: true, tooltip: { title: "Overall Index", description: "מדד כולל המשקלל את כל הפרמטרים למדד אחד.", details: [{ label: "חודש קודם", value: "69" }, { label: "שינוי", value: "+5" }] } },
  ];

  const tabs: { key: AdTab; label: string }[] = [
    { key: "brand-reputation", label: "Brand Reputation" },
    { key: "ad-control", label: "בקרת פרסום" },
    { key: "narratives", label: "זיהוי נרטיבים" },
  ];

  const panelTitles: Record<AdTab, { title: string; sub: string }> = {
    "brand-reputation": { title: "Brand Reputation Index", sub: "בנק דיסקונט · Q2 2025" },
    "ad-control": { title: "בקרת פרסום", sub: "Marketing Intelligence · בנק דיסקונט · Q2 2025" },
    "narratives": { title: "זיהוי נרטיבים", sub: "Narrative Intelligence · בנק דיסקונט · Q2 2025" },
  };

  return (
    <div>
      <MetricsRow metrics={metrics} />

      <div className="panel">
        <div className="panel-hdr">
          <span className="panel-title">{panelTitles[activeTab].title}</span>
          <span className="panel-sub">{panelTitles[activeTab].sub}</span>
        </div>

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
        {activeTab === "brand-reputation" && <BrandReputationTab />}
        {activeTab === "ad-control" && <AdControlTab />}
        {activeTab === "narratives" && <NarrativeDetectionTab />}
      </div>
    </div>
  );
}
