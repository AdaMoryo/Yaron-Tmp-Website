import { useState } from "react";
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
interface SentimentChannel {
  label: string;
  value: number;
  color: string;
}

interface Influencer {
  avatar: string;
  avatarColor: string;
  name: string;
  meta: string;
  sentiment: string;
  sentimentColor: string;
  reach: string;
}

interface NarrativeInsight {
  className: string;
  title: string;
  body: string;
}

interface NarrativeAction {
  className: string;
  title: string;
  body: string;
}

interface Narrative {
  title: string;
  detailTitle: string;
  badge: string;
  badgeType: "pos" | "neg" | "neu";
  mentions: string;
  trendLabel: string;
  trendType: "up" | "dn" | "st";
  barWidth: number;
  barColor: string;
  chartData: number[];
  chartColor: string;
  sentiment: SentimentChannel[];
  insight: NarrativeInsight;
  influencers: Influencer[];
  action: NarrativeAction;
  btn1: string;
  btn2: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────
const NARRATIVES: Narrative[] = [
  {
    title: "דיגיטציה ומודרניזציה",
    detailTitle: "דיגיטציה ומודרניזציה — פירוט",
    badge: "חיובי",
    badgeType: "pos",
    mentions: "1,240 אזכורים",
    trendLabel: "▲ +23%",
    trendType: "up",
    barWidth: 85,
    barColor: "#27AE60",
    chartData: [60, 65, 68, 72, 78, 85],
    chartColor: "#27AE60",
    sentiment: [
      { label: "דיגיטל", value: 88, color: "#27AE60" },
      { label: "TV", value: 72, color: "#27AE60" },
      { label: "עיתונות", value: 65, color: "#27AE60" },
      { label: "סושיאל", value: 58, color: "#FF6B00" },
    ],
    insight: { className: "ins", title: "נרטיב מוביל", body: "קמפיין Digital Banking מחזק את הנרטיב — 85% חיובי. מומנטום גבוה ב-6 חודשים." },
    influencers: [
      { avatar: "כ", avatarColor: "#E8622A", name: "כלכליסט — מערכת", meta: "עיתונות · דיגיטציה", sentiment: "חיובי", sentimentColor: "#27AE60", reach: "1.2M reach" },
      { avatar: "ד", avatarColor: "#4A6FA5", name: "דנה בן גל", meta: "משפיענית · Finance", sentiment: "חיובי", sentimentColor: "#27AE60", reach: "240K reach" },
      { avatar: "נ", avatarColor: "#27AE60", name: "נועם לוי", meta: "Tech · סושיאל", sentiment: "חיובי", sentimentColor: "#27AE60", reach: "180K reach" },
      { avatar: "צ", avatarColor: "#888", name: "צרכנות ישראל", meta: "פורום", sentiment: "ניטרלי", sentimentColor: "#ADADAD", reach: "85K reach" },
    ],
    action: { className: "ins", title: "חזק את המומנטום", body: "הנרטיב עולה — מומלץ לשלוח הודעה לעיתונות שמחזקת את מסר הדיגיטציה תוך 48 שעות." },
    btn1: "צור הודעה לעיתונות שמחזקת את נרטיב הדיגיטציה של בנק דיסקונט",
    btn2: "מה המשפיענים המובילים לפנות אליהם בנרטיב הדיגיטציה?",
  },
  {
    title: "אמינות ויציבות פיננסית",
    detailTitle: "אמינות ויציבות פיננסית — פירוט",
    badge: "חיובי",
    badgeType: "pos",
    mentions: "890 אזכורים",
    trendLabel: "— יציב",
    trendType: "st",
    barWidth: 68,
    barColor: "#27AE60",
    chartData: [55, 58, 60, 63, 66, 68],
    chartColor: "#27AE60",
    sentiment: [
      { label: "עיתונות", value: 80, color: "#27AE60" },
      { label: "TV", value: 74, color: "#27AE60" },
      { label: "דיגיטל", value: 68, color: "#27AE60" },
      { label: "סושיאל", value: 52, color: "#FF6B00" },
    ],
    insight: { className: "ins", title: "נרטיב יציב וחזק", body: "אמינות פיננסית נוכחת בכל הערוצים — בעיקר בסיקור אנליסטים ועיתונות כלכלית." },
    influencers: [
      { avatar: "ת", avatarColor: "#4A6FA5", name: "TheMarker — מערכת", meta: "עיתונות כלכלית", sentiment: "חיובי", sentimentColor: "#27AE60", reach: "800K reach" },
      { avatar: "א", avatarColor: "#27AE60", name: "אנליסט UBS", meta: "אנליסט פיננסי", sentiment: "חיובי", sentimentColor: "#27AE60", reach: "45K reach" },
      { avatar: "ג", avatarColor: "#888", name: "גלובס", meta: "עיתונות", sentiment: "ניטרלי", sentimentColor: "#ADADAD", reach: "650K reach" },
    ],
    action: { className: "ins", title: "שמור על יציבות", body: "הנרטיב יציב ואמין — מומלץ לפרסם דוח רבעוני שמחזק את המסר הפיננסי." },
    btn1: "כתוב סיכום דוח רבעוני שמחזק את נרטיב היציבות הפיננסית",
    btn2: "מי האנליסטים המרכזיים שמדברים על יציבות דיסקונט?",
  },
  {
    title: "עמלות ועלויות שירות",
    detailTitle: "עמלות ועלויות שירות — פירוט",
    badge: "שלילי",
    badgeType: "neg",
    mentions: "560 אזכורים",
    trendLabel: "▲ +38% ⚠",
    trendType: "dn",
    barWidth: 44,
    barColor: "#E05050",
    chartData: [20, 22, 25, 28, 32, 44],
    chartColor: "#E05050",
    sentiment: [
      { label: "פורומים", value: 82, color: "#E05050" },
      { label: "סושיאל", value: 74, color: "#E05050" },
      { label: "עיתונות", value: 35, color: "#FF6B00" },
      { label: "TV", value: 18, color: "#ADADAD" },
    ],
    insight: { className: "ins warn", title: "אזהרה — נרטיב עולה", body: "נרטיב שלילי עלה ב-38% תוך רבעון — פורומי צרכנים וסושיאל מובילים. דורש תגובה מיידית." },
    influencers: [
      { avatar: "פ", avatarColor: "#E05050", name: "פורום צרכנות ישראל", meta: "פורום · עמלות", sentiment: "שלילי", sentimentColor: "#E05050", reach: "85K reach" },
      { avatar: "ר", avatarColor: "#E05050", name: "רינת אבישי", meta: "עיתונאית · News", sentiment: "שלילי", sentimentColor: "#E05050", reach: "410K reach" },
      { avatar: "ט", avatarColor: "#888", name: "טוויטר — שיח", meta: "סושיאל · ביקורת", sentiment: "שלילי", sentimentColor: "#E05050", reach: "120K reach" },
    ],
    action: { className: "ins warn", title: "תגובה מיידית נדרשת", body: "מומלץ לפרסם הבהרה לגבי מדיניות העמלות ולפנות לעיתונאים עם מסר שקוף תוך 24 שעות." },
    btn1: "כתוב הצהרה שקופה על מדיניות עמלות בנק דיסקונט",
    btn2: "מה הכי מטריד את הלקוחות בנרטיב העמלות?",
  },
  {
    title: "אחריות חברתית ESG",
    detailTitle: "אחריות חברתית ESG — פירוט",
    badge: "ניטרלי",
    badgeType: "neu",
    mentions: "320 אזכורים",
    trendLabel: "— יציב",
    trendType: "st",
    barWidth: 26,
    barColor: "#ADADAD",
    chartData: [22, 24, 26, 26, 28, 26],
    chartColor: "#ADADAD",
    sentiment: [
      { label: "עיתונות", value: 55, color: "#FF6B00" },
      { label: "TV", value: 48, color: "#FF6B00" },
      { label: "דיגיטל", value: 42, color: "#ADADAD" },
      { label: "סושיאל", value: 35, color: "#ADADAD" },
    ],
    insight: { className: "ins", title: "הזדמנות לחיזוק", body: "ESG מוזכר אך לא בולט — הזדמנות לקדם את המסר ב-2025 דרך קמפיין ייעודי." },
    influencers: [
      { avatar: "י", avatarColor: "#27AE60", name: "ידיעות אחרונות", meta: "עיתונות כללית", sentiment: "ניטרלי", sentimentColor: "#ADADAD", reach: "1.8M reach" },
      { avatar: "ד", avatarColor: "#4A6FA5", name: "דובר הבנק", meta: "תקשורת פנימית", sentiment: "חיובי", sentimentColor: "#27AE60", reach: "—" },
      { avatar: "ע", avatarColor: "#888", name: "עמותת כלכלה ירוקה", meta: "ארגון חברתי", sentiment: "ניטרלי", sentimentColor: "#ADADAD", reach: "12K reach" },
    ],
    action: { className: "ins", title: "קדם את הנרטיב", body: "ESG יכול להפוך למנוע צמיחה — מומלץ לבנות קמפיין תוכן ייעודי לחודשים הקרובים." },
    btn1: "בנה תכנית תוכן ל-ESG עבור בנק דיסקונט",
    btn2: "מי המשפיענים הנכונים לקמפיין ESG?",
  },
];

const CHART_LABELS = ["Q1 24", "Q2 24", "Q3 24", "Q4 24", "Q1 25", "Q2 25"];

// ─── Component ───────────────────────────────────────────────────────────────
export default function NarrativesPage() {
  const [selected, setSelected] = useState(0);
  const { accentColor, accentColorLight, colors } = useThemeContext();

  const narr = NARRATIVES[selected];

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

  const chartData = {
    labels: CHART_LABELS,
    datasets: [
      {
        data: narr.chartData,
        borderColor: narr.chartColor === "#27AE60" ? colors.success : narr.chartColor === "#E05050" ? colors.danger : narr.chartColor,
        backgroundColor: (narr.chartColor === "#27AE60" ? colors.success : narr.chartColor === "#E05050" ? colors.danger : narr.chartColor) + "18",
        borderWidth: 2.5,
        pointRadius: 4,
        pointBackgroundColor: narr.chartColor === "#27AE60" ? colors.success : narr.chartColor === "#E05050" ? colors.danger : narr.chartColor,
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

  const badgeClass = (type: string) => {
    if (type === "pos") return "narr-badge narr-badge-pos";
    if (type === "neg") return "narr-badge narr-badge-neg";
    return "narr-badge narr-badge-neu";
  };

  const trendClass = (type: string) => {
    if (type === "up") return "narr-trend narr-trend-up";
    if (type === "dn") return "narr-trend narr-trend-dn";
    return "narr-trend narr-trend-st";
  };

  return (
    <div>
      <MetricsRow metrics={metrics} />

      <div className="panel">
        <div className="panel-hdr">
          <span className="panel-title">Narratives</span>
          <span className="panel-sub">לחץ על נרטיב לפרטים · בנק דיסקונט · Q2 2025</span>
        </div>

        <div className="narr-grid">
          {/* Column 1: Narrative list */}
          <div className="narr-col">
            <div className="narr-col-label">
              נרטיבים פעילים{" "}
              <span style={{ fontSize: "10px", color: accentColor, fontWeight: 500 }}>
                {NARRATIVES.length}
              </span>
            </div>

            {NARRATIVES.map((n, i) => (
              <div
                key={i}
                className={`narr-card${selected === i ? " selected" : ""}`}
                onClick={() => setSelected(i)}
              >
                <div className="narr-card-top">
                  <span className="narr-card-title">{n.title}</span>
                  <span className={badgeClass(n.badgeType)}>{n.badge}</span>
                </div>
                <div className="narr-card-meta">
                  {n.mentions} <span className={trendClass(n.trendType)}>{n.trendLabel}</span>
                </div>
                <div className="narr-bar">
                  <div
                    className="narr-bar-fill"
                    style={{ width: `${n.barWidth}%`, background: n.barColor }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Column 2: Detail */}
          <div className="narr-col">
            <div className="narr-col-label">{narr.detailTitle}</div>

            <div className="narr-col-label" style={{ marginTop: 0 }}>מגמה</div>
            <div style={{ height: "130px", position: "relative", marginBottom: "16px" }}>
              <Line data={chartData} options={chartOptions} />
            </div>

            <div className="narr-col-label">סנטימנט לפי ערוץ</div>
            {narr.sentiment.map((s, i) => {
              const resolvedColor = s.color === "#FF6B00" ? accentColor : s.color === "#27AE60" ? colors.success : s.color === "#E05050" ? colors.danger : s.color;
              return (
                <div key={i} className="narr-sent-row">
                  <div className="narr-sent-lbl">{s.label}</div>
                  <div className="narr-sent-bar-bg">
                    <div
                      className="narr-sent-bar-fill"
                      style={{ width: `${s.value}%`, background: resolvedColor }}
                    />
                  </div>
                  <div className="narr-sent-val" style={{ color: resolvedColor }}>
                    {s.value}%
                  </div>
                </div>
              );
            })}

            <div className="narr-col-label" style={{ marginTop: "14px" }}>תובנות AI</div>
            <div className={narr.insight.className === "ins warn" ? "narr-insight warn" : "narr-insight"}>
              <div className="narr-insight-title">{narr.insight.title}</div>
              <div className="narr-insight-body">{narr.insight.body}</div>
            </div>
          </div>

          {/* Column 3: Influencers + Action */}
          <div className="narr-col">
            <div className="narr-col-label">מי מוביל את הנרטיב</div>
            {narr.influencers.map((inf, i) => (
              <div key={i} className="narr-inf-row">
                <div className="narr-inf-avatar" style={{ background: inf.avatarColor }}>
                  {inf.avatar}
                </div>
                <div className="narr-inf-body">
                  <div className="narr-inf-name">{inf.name}</div>
                  <div className="narr-inf-meta">{inf.meta}</div>
                </div>
                <div className="narr-inf-right">
                  <div className="narr-inf-sent" style={{ color: inf.sentimentColor }}>
                    {inf.sentiment}
                  </div>
                  <div className="narr-inf-reach">{inf.reach}</div>
                </div>
              </div>
            ))}

            <div className="narr-col-label" style={{ marginTop: "16px" }}>המלצת פעולה</div>
            <div className={narr.action.className === "ins warn" ? "narr-insight warn" : "narr-insight"}>
              <div className="narr-insight-title">{narr.action.title}</div>
              <div className="narr-insight-body">{narr.action.body}</div>
            </div>
            <div style={{ marginTop: "8px", display: "flex", gap: "8px" }}>
              <button className="narr-action-btn primary">{narr.btn1.length > 30 ? "שלח הודעה ↗" : narr.btn1}</button>
              <button className="narr-action-btn secondary">מי לפנות ↗</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
