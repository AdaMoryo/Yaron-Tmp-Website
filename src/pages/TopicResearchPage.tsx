import { useState } from "react";
import { useThemeContext } from "../theme";
import MetricsRow from "../components/MetricsRow";

interface TopicData {
  title: string;
  pos: number;
  neu: number;
  neg: number;
  bars: { name: string; value: string; width: number; highlight: boolean }[];
  ins1: string;
  ins2: string;
}

const TOPICS = [
  { key: "digital", name: "Digital Banking", meta: "4,200 אזכורים · עולה ▲", width: 84 },
  { key: "fees", name: "Bank Fees", meta: "2,100 אזכורים · עולה ⚠", width: 42 },
  { key: "esg", name: "ESG & Sustainability", meta: "980 אזכורים · יציב →", width: 20 },
  { key: "service", name: "Customer Service", meta: "1,560 אזכורים · יציב →", width: 31 },
];

const TOPIC_DATA: Record<string, TopicData> = {
  digital: {
    title: "Digital Banking — פירוט",
    pos: 68, neu: 24, neg: 8,
    bars: [
      { name: "Digital media", value: "42%", width: 84, highlight: true },
      { name: "Social networks", value: "28%", width: 56, highlight: false },
      { name: "Traditional press", value: "18%", width: 36, highlight: false },
      { name: "TV & Radio", value: "12%", width: 24, highlight: false },
    ],
    ins1: "נרטיב מוביל — Digital Banking הוא הנרטיב הצומח ביותר בקטגוריה. 68% חיובי.",
    ins2: "תת-נושא מתפתח — AI בבנקאות עלה 340% ב-12 חודשים. הזדמנות לנרטיב.",
  },
  fees: {
    title: "Bank Fees — פירוט",
    pos: 22, neu: 34, neg: 44,
    bars: [
      { name: "Social networks", value: "52%", width: 52, highlight: false },
      { name: "Forums", value: "28%", width: 28, highlight: false },
      { name: "Press", value: "14%", width: 14, highlight: false },
      { name: "TV", value: "6%", width: 6, highlight: false },
    ],
    ins1: "נרטיב שלילי — 44% שלילי. דורש תגובה פרואקטיבית.",
    ins2: "פורומים מובילים — 52% מהשיח בפורומים צרכניים.",
  },
  esg: {
    title: "ESG & Sustainability — פירוט",
    pos: 55, neu: 38, neg: 7,
    bars: [
      { name: "Press", value: "44%", width: 44, highlight: false },
      { name: "LinkedIn", value: "32%", width: 32, highlight: false },
      { name: "Digital", value: "18%", width: 18, highlight: false },
      { name: "TV", value: "6%", width: 6, highlight: false },
    ],
    ins1: "נרטיב ניטרלי — הזדמנות לחזק ולהוביל.",
    ins2: "LinkedIn מוביל — קהל מקצועי ועסקי.",
  },
  service: {
    title: "Customer Service — פירוט",
    pos: 48, neu: 32, neg: 20,
    bars: [
      { name: "Social", value: "58%", width: 58, highlight: false },
      { name: "Forums", value: "24%", width: 24, highlight: false },
      { name: "Press", value: "12%", width: 12, highlight: false },
      { name: "Review sites", value: "6%", width: 6, highlight: false },
    ],
    ins1: "שיפור נדרש — 20% שלילי בנושא שירות.",
    ins2: "סושיאל מוביל — 58% מהשיח בפלטפורמות חברתיות.",
  },
};

export default function TopicResearchPage() {
  const [activeTopic, setActiveTopic] = useState("digital");
  const { accentColor } = useThemeContext();
  const data = TOPIC_DATA[activeTopic];

  const metrics = [
    { label: "Active Studies", value: "12", arrow: "▲", color: accentColor, priority: "low" as const, tooltip: { title: "Active Studies", description: "מספר המחקרים הפעילים כרגע במערכת. כולל מחקרי נושא, מחקרי מסר ומחקרי קהל.", details: [{ label: "השבוע", value: "+2" }, { label: "ממוצע חודשי", value: "9.4" }] } },
    { label: "Sources Analyzed", value: "8.4K", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Sources Analyzed", description: "סך המקורות שנותחו ב-30 הימים האחרונים — כולל מדיה חברתית, עיתונות, פורומים ובלוגים.", details: [{ label: "מדיה חברתית", value: "4.2K" }, { label: "עיתונות", value: "2.1K" }, { label: "פורומים", value: "2.1K" }] } },
    { label: "Thought Leaders", value: "34", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Thought Leaders", description: "מובילי דעה פעילים שזוהו בנושאים הנחקרים. כולל אקדמיה, עיתונאים ומשפיענים.", details: [{ label: "חיובי", value: "22" }, { label: "ניטרלי", value: "8" }, { label: "שלילי", value: "4" }] } },
    { label: "Positive Sentiment", value: "68%", arrow: "▲", color: accentColor, priority: "high" as const, tooltip: { title: "Positive Sentiment", description: "אחוז הסנטימנט החיובי מתוך כלל האזכורים שנותחו. עלייה של 5% לעומת החודש הקודם.", details: [{ label: "חודש קודם", value: "63%" }, { label: "שינוי", value: "+5%" }] } },
    { label: "Clusters Mapped", value: "6", arrow: "→", color: "#ADADAD", priority: "low" as const, tooltip: { title: "Clusters Mapped", description: "מספר אשכולות הנושא שמופו. יציב — אין שינוי מהחודש הקודם.", details: [{ label: "ממוצע גודל", value: "1.4K" }, { label: "חדשים", value: "0" }] } },
    { label: "Key Messengers", value: "24", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Key Messengers", description: "שליחי מפתח שמפיצים את הנרטיבים המרכזיים. עלייה של 3 שליחים חדשים.", details: [{ label: "חדשים השבוע", value: "+3" }, { label: "Reach ממוצע", value: "180K" }] } },
    { label: "Panel Studies", value: "3", arrow: "▲", color: accentColor, priority: "low" as const, tooltip: { title: "Panel Studies", description: "מחקרי פאנל פעילים — סקרים ומחקרי עומק עם קהלי יעד ממוקדים.", details: [{ label: "משיבים", value: "1,240" }, { label: "שיעור תגובה", value: "34%" }] } },
    { label: "Overall Index", value: "81", arrow: "▲", color: "rgba(255,255,255,.8)", highlight: true, tooltip: { title: "Overall Index", description: "מדד כולל המשקלל את כל הפרמטרים — סנטימנט, נוכחות, השפעה ומגמה. ציון 81 מעיד על מצב חיובי.", details: [{ label: "חודש קודם", value: "76" }, { label: "שינוי", value: "+5" }, { label: "יעד", value: "85" }] } },
  ];

  return (
    <div>
      <MetricsRow metrics={metrics} />
      <div className="panel">
        <div className="panel-hdr">
          <span className="panel-title">Topic Research</span>
          <span className="panel-sub">בנק דיסקונט · Q2 2025</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "240px 1fr 220px", minHeight: 400 }}>
          {/* Column 1: Topics */}
          <div style={{ padding: 16, borderRight: "0.5px solid var(--color-border-tertiary)" }}>
            <div className="col-label">נושאים פעילים</div>
            {TOPICS.map((t) => (
              <div
                key={t.key}
                onClick={() => setActiveTopic(t.key)}
                style={{
                  border: activeTopic === t.key ? `1.5px solid ${accentColor}` : "0.5px solid var(--color-border-tertiary)",
                  background: activeTopic === t.key ? "var(--color-accent-light)" : "transparent",
                  borderRadius: 8, padding: "10px 13px", marginBottom: 8, cursor: "pointer",
                  transition: "border-color .15s",
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 3 }}>{t.name}</div>
                <div style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>{t.meta}</div>
                <div style={{ height: 3, background: "var(--color-background-secondary)", borderRadius: 2, marginTop: 6 }}>
                  <div style={{ height: 3, borderRadius: 2, width: `${t.width}%`, background: activeTopic === t.key ? accentColor : "#ADADAD" }} />
                </div>
              </div>
            ))}
          </div>

          {/* Column 2: Topic Detail */}
          <div style={{ padding: 16, borderRight: "0.5px solid var(--color-border-tertiary)" }}>
            <div className="col-label">{data.title}</div>
            <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
              <div style={{ flex: 1, background: "var(--color-background-secondary)", borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 22, fontWeight: 400, color: accentColor }}>{data.pos}%</div>
                <div style={{ fontSize: 9, letterSpacing: ".07em", textTransform: "uppercase", color: "var(--color-text-tertiary)", marginTop: 2 }}>Positive</div>
              </div>
              <div style={{ flex: 1, background: "var(--color-background-secondary)", borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 22, fontWeight: 400, color: "var(--color-text-primary)" }}>{data.neu}%</div>
                <div style={{ fontSize: 9, letterSpacing: ".07em", textTransform: "uppercase", color: "var(--color-text-tertiary)", marginTop: 2 }}>Neutral</div>
              </div>
              <div style={{ flex: 1, background: "var(--color-background-secondary)", borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 22, fontWeight: 400, color: "#ADADAD" }}>{data.neg}%</div>
                <div style={{ fontSize: 9, letterSpacing: ".07em", textTransform: "uppercase", color: "var(--color-text-tertiary)", marginTop: 2 }}>Negative</div>
              </div>
            </div>
            <div className="col-label">מקורות ההתייחסות</div>
            {data.bars.map((b) => (
              <div key={b.name} style={{ marginBottom: 9 }}>
                <div style={{ fontSize: 11, color: "var(--color-text-primary)", marginBottom: 3, display: "flex", justifyContent: "space-between" }}>
                  <span>{b.name}</span><span style={{ color: b.highlight ? accentColor : "inherit" }}>{b.value}</span>
                </div>
                <div style={{ height: 6, background: "var(--color-background-secondary)", borderRadius: 3 }}>
                  <div style={{ height: 6, borderRadius: 3, width: `${b.width}%`, background: b.highlight ? accentColor : "#ADADAD" }} />
                </div>
              </div>
            ))}
            <div className="col-label" style={{ marginTop: 14 }}>תובנות</div>
            <div className="insight"><div className="insight-title">{data.ins1.split("—")[0]}</div><div className="insight-body">{data.ins1.split("—").slice(1).join("—")}</div></div>
            <div className="insight" style={{ borderLeftColor: "#ADADAD", background: "var(--color-background-secondary)" }}>
              <div className="insight-body">{data.ins2}</div>
            </div>
          </div>

          {/* Column 3: Thought Leaders */}
          <div style={{ padding: 16 }}>
            <div className="col-label">מובילי ההתייחסות</div>
            {[
              { initial: "פ", name: "פרופ' עמיר כהן", type: "אקדמיה · כלכלה", sent: "חיובי", reach: "45K reach", color: accentColor, sentColor: accentColor },
              { initial: "כ", name: "כלכליסט", type: "עיתונות כלכלית", sent: "ניטרלי", reach: "1.2M reach", color: "#ADADAD", sentColor: "#ADADAD" },
              { initial: "ד", name: "דנה בן גל", type: "משפיענית · Finance", sent: "חיובי", reach: "240K reach", color: accentColor, sentColor: accentColor },
              { initial: "נ", name: "נגיד בנק ישראל", type: "רגולציה", sent: "ניטרלי", reach: "800K reach", color: "#ADADAD", sentColor: "#ADADAD" },
            ].map((p) => (
              <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: "white", flexShrink: 0 }}>{p.initial}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-primary)" }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>{p.type}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: p.sentColor }}>{p.sent}</div>
                  <div style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>{p.reach}</div>
                </div>
              </div>
            ))}
            <div className="col-label" style={{ marginTop: 14 }}>מגמה חודשית</div>
            <div style={{ height: 80, background: "var(--color-background-secondary)", borderRadius: 6, display: "flex", alignItems: "flex-end", padding: 8, gap: 4, marginTop: 8 }}>
              {[30, 45, 55, 60, 70, 84].map((h, i) => (
                <div key={i} style={{ height: `${h}%`, borderRadius: "2px 2px 0 0", flex: 1, background: h >= 70 ? accentColor : "#ADADAD", opacity: h >= 70 ? 1 : 0.4 + i * 0.1 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
