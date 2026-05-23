import { useState } from "react";
import { useThemeContext } from "../theme";
import MetricsRow from "../components/MetricsRow";

type FeedTab = "all" | "tv" | "web" | "press" | "radio";

interface Article {
  id: number;
  type: string;
  icon: string;
  source: string;
  date: string;
  headline: string;
  snippet: string;
  likes: string;
  shares: string;
  comments: string;
}

interface PublishedCard {
  source: string;
  icon: string;
  date: string;
  headline: string;
  snippet: string;
}

const articles: Article[] = [
  {
    id: 0,
    type: "web",
    icon: "web",
    source: "Ynet",
    date: "היום, 10:24",
    headline: '"דיסקונט מוביל מהפכה בבנקאות הדיגיטלית הישראלית"',
    snippet: "הבנק הציג שירותים חדשניים שמאפשרים ניהול חשבון מלא מהנייד — מומחים מציינים כי מדובר בצעד משמעותי לעתיד הבנקאות.",
    likes: "1,142",
    shares: "2,810",
    comments: "156",
  },
  {
    id: 1,
    type: "tv",
    icon: "tv",
    source: "כלכליסט TV",
    date: "היום, 08:15",
    headline: '"מנכ"ל דיסקונט: הלקוחות שלנו הם הלב של כל החלטה"',
    snippet: "בראיון בלעדי דיבר המנכ\"ל על האסטרטגיה לשנת 2025 ועל מחויבות הבנק לחדשנות ושירות לקוחות ברמה הגבוהה ביותר.",
    likes: "889",
    shares: "1,204",
    comments: "98",
  },
  {
    id: 2,
    type: "press",
    icon: "press",
    source: "TheMarker",
    date: "אתמול, 18:30",
    headline: '"דיסקונט — הבנק שהבין שהעתיד הוא דיגיטלי"',
    snippet: "סקירה מעמיקה על תהליך הטרנספורמציה הדיגיטלית של הבנק, כולל השקעות בטכנולוגיה ועיצוב חווית משתמש מחודשת.",
    likes: "2,014",
    shares: "3,120",
    comments: "241",
  },
  {
    id: 3,
    type: "press",
    icon: "press",
    source: "גלובס",
    date: "אתמול, 14:10",
    headline: '"דיסקונט דיגיטל — ציון 9.2 מלקוחות בסקר שביעות רצון"',
    snippet: "סקר עצמאי שערכה חברת Nielsen מצא כי לקוחות דיסקונט מדרגים את חווית האפליקציה הגבוה ביותר בענף הבנקאי.",
    likes: "743",
    shares: "980",
    comments: "67",
  },
  {
    id: 4,
    type: "radio",
    icon: "radio",
    source: "גלגלץ",
    date: "לפני יומיים",
    headline: '"הבנק שמאמין בלקוחות — מדיניות אפס עמלות על פעולות בסיסיות"',
    snippet: "גלגלץ דיווח על מדיניות חדשה של דיסקונט לביטול עמלות על פעולות יומיומיות — צעד שזכה לשבחים רבים מאנליסטים.",
    likes: "412",
    shares: "670",
    comments: "44",
  },
  {
    id: 5,
    type: "web",
    icon: "web",
    source: "Calcalist",
    date: "לפני 3 ימים",
    headline: '"דיסקונט ESG — בנק שמחויב לקהילה ולסביבה"',
    snippet: "כלכליסט פרסם סקירה חיובית על יוזמות ה-ESG של הבנק, הכוללות השקעות בחינוך פיננסי ותוכניות קיימות.",
    likes: "334",
    shares: "520",
    comments: "29",
  },
];

const initialPublished: PublishedCard[] = [
  {
    source: "Ynet",
    icon: "web",
    date: "היום",
    headline: '"דיסקונט מוביל מהפכה בבנקאות הדיגיטלית הישראלית"',
    snippet: "הבנק הציג שירותים חדשניים שמאפשרים ניהול חשבון מלא מהנייד...",
  },
  {
    source: "כלכליסט TV",
    icon: "tv",
    date: "היום",
    headline: '"מנכ"ל דיסקונט: הלקוחות שלנו הם הלב של כל החלטה"',
    snippet: "בראיון בלעדי דיבר המנכ\"ל על האסטרטגיה לשנת 2025...",
  },
  {
    source: "TheMarker",
    icon: "press",
    date: "אתמול",
    headline: '"דיסקונט — הבנק שהבין שהעתיד הוא דיגיטלי"',
    snippet: "סקירה מעמיקה על תהליך הטרנספורמציה הדיגיטלית...",
  },
];

function SourceIcon({ type, size = 12 }: { type: string; size?: number }) {
  const style = { width: size, height: size };
  switch (type) {
    case "tv":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={style}>
          <rect x="2" y="7" width="20" height="13" rx="2" />
          <path d="M16 2l-4 5-4-5" />
        </svg>
      );
    case "web":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={style}>
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" />
        </svg>
      );
    case "press":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={style}>
          <path d="M4 4h16v16H4zM4 9h16M9 9v11" />
        </svg>
      );
    case "radio":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={style}>
          <rect x="2" y="9" width="20" height="12" rx="2" />
          <circle cx="8" cy="15" r="2" />
          <path d="M14 12h4M14 15h4" />
          <path d="M6 9l10-5" />
        </svg>
      );
    default:
      return null;
  }
}

export default function TickerPage() {
  const [activeTab, setActiveTab] = useState<FeedTab>("all");
  const [sentIds, setSentIds] = useState<Set<number>>(new Set());
  const [publishedCards, setPublishedCards] = useState<PublishedCard[]>(initialPublished);
  const { accentColor } = useThemeContext();

  const publishedCount = publishedCards.length;

  const filteredArticles = articles.filter(
    (a) => activeTab === "all" || a.type === activeTab
  );

  function handleSendToSite(article: Article) {
    setSentIds((prev) => new Set(prev).add(article.id));
    setPublishedCards((prev) => [
      {
        source: article.source,
        icon: article.icon,
        date: article.date.split(",")[0] || article.date,
        headline: article.headline,
        snippet: article.snippet.slice(0, 60) + "...",
      },
      ...prev,
    ]);
  }

  const metrics = [
    { label: "Engagement", value: "7.2", arrow: "▲", color: "#27AE60", priority: "medium" as const, tooltip: { title: "Engagement", description: "שיעור מעורבות ממוצע על פני כל הפלטפורמות.", details: [{ label: "שיא", value: "9.1" }, { label: "ממוצע", value: "6.4" }] } },
    { label: "Press Releases", value: "43", arrow: "▼", color: "#E05050", priority: "high" as const, tooltip: { title: "Press Releases", description: "מספר הודעות לעיתונות שפורסמו החודש.", details: [{ label: "חודש קודם", value: "51" }, { label: "שינוי", value: "-16%" }] } },
    { label: "Sentiment", value: "85", arrow: "▲", color: "#27AE60", priority: "medium" as const, tooltip: { title: "Sentiment", description: "ציון סנטימנט כולל מבוסס ניתוח שפה טבעית.", details: [{ label: "חיובי", value: "72%" }, { label: "שלילי", value: "8%" }] } },
    { label: "Pick-ups", value: "56", arrow: "▲", color: "#27AE60", priority: "low" as const, tooltip: { title: "Pick-ups", description: "מספר הפיקאפים התקשורתיים — כתבות שנכתבו בעקבות הודעות.", details: [{ label: "שיעור פיקאפ", value: "130%" }, { label: "חודש קודם", value: "42" }] } },
    { label: "Tone Score", value: "91", arrow: "▲", color: "#27AE60", priority: "low" as const, tooltip: { title: "Tone Score", description: "ציון הטון הכולל — מודד את האופן שבו המותג מוצג.", details: [{ label: "חודש קודם", value: "87" }, { label: "שינוי", value: "+4" }] } },
    { label: "Share of Voice", value: "28.3", arrow: "▲", color: "#27AE60", priority: "high" as const, tooltip: { title: "Share of Voice", description: "נתח הקול שלנו מתוך כלל השיח בקטגוריה.", details: [{ label: "מתחרה מוביל", value: "31.2%" }, { label: "פער", value: "-2.9%" }] } },
    { label: "Ticker Live", value: String(publishedCount), arrow: "", color: accentColor, priority: "low" as const, tooltip: { title: "Ticker Live", description: "מספר הפריטים החיים כרגע בטיקר — עדכונים בזמן אמת.", details: [{ label: "היום", value: String(publishedCount) }, { label: "אתמול", value: "11" }] } },
    { label: "Overall Index", value: "81.6", arrow: "▲", color: "rgba(255,255,255,.9)", highlight: true, tooltip: { title: "Overall Index", description: "מדד כולל המשקלל את כל הפרמטרים — חשיפה, סנטימנט, מעורבות ונתח קול.", details: [{ label: "חודש קודם", value: "76.8" }, { label: "שינוי", value: "+4.8" }] } },
  ];

  const tabs: { key: FeedTab; label: string }[] = [
    { key: "all", label: "הכל" },
    { key: "tv", label: "טלוויזיה" },
    { key: "web", label: "דיגיטל" },
    { key: "press", label: "עיתונות" },
  ];

  return (
    <div>
      <MetricsRow metrics={metrics} />

      {/* Main panel */}
      <div className="panel">
        <div className="panel-hdr">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="panel-title">Ticker</span>
            <span style={{
              background: `${accentColor}1A`,
              color: accentColor,
              borderRadius: 6,
              padding: "3px 10px",
              fontSize: 11,
              fontWeight: 500,
            }}>
              {publishedCount} פעיל באתר
            </span>
          </div>
          <span className="panel-sub">גלול · מצא · לחץ ושגר לאתר</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 460 }}>
          {/* Left: Feed */}
          <div style={{ borderRight: "0.5px solid var(--color-border-tertiary)" }}>
            {/* Tabs */}
            <div style={{ display: "flex", padding: "0 16px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
              {tabs.map((tab) => (
                <div
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    padding: "9px 12px",
                    fontSize: 10,
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    color: activeTab === tab.key ? accentColor : "var(--color-text-tertiary)",
                    borderBottom: activeTab === tab.key ? `2px solid ${accentColor}` : "2px solid transparent",
                    marginBottom: "-0.5px",
                  }}
                >
                  {tab.label}
                </div>
              ))}
            </div>

            {/* Articles feed */}
            <div style={{ overflowY: "auto", height: 400, padding: "12px 16px" }}>
              {filteredArticles.map((article) => {
                const isSent = sentIds.has(article.id);
                return (
                  <div
                    key={article.id}
                    style={{
                      border: "0.5px solid var(--color-border-tertiary)",
                      borderRadius: 10,
                      padding: "12px 14px",
                      marginBottom: 10,
                      position: "relative",
                      opacity: isSent ? 0.45 : 1,
                      pointerEvents: isSent ? "none" : "auto",
                      transition: "border-color .15s, box-shadow .15s",
                    }}
                    onMouseEnter={(e) => {
                      if (!isSent) {
                        e.currentTarget.style.borderColor = "#F0A070";
                        e.currentTarget.style.boxShadow = "0 2px 12px rgba(240,107,0,.1)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-border-tertiary)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    {isSent && (
                      <div style={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        background: "rgba(39,174,96,.12)",
                        color: "#27AE60",
                        fontSize: 9,
                        padding: "2px 8px",
                        borderRadius: 4,
                        fontWeight: 500,
                      }}>
                        ✓ באתר
                      </div>
                    )}

                    {/* Article top */}
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <div style={{
                        width: 24,
                        height: 24,
                        borderRadius: 5,
                        background: "var(--color-background-secondary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        color: "var(--color-text-tertiary)",
                      }}>
                        <SourceIcon type={article.icon} />
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-primary)" }}>
                        {article.source}
                      </span>
                      <span style={{ fontSize: 10, color: "var(--color-text-tertiary)", marginLeft: "auto" }}>
                        {article.date}
                      </span>
                    </div>

                    {/* Headline & snippet */}
                    <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)", lineHeight: 1.4, marginBottom: 5 }}>
                      {article.headline}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--color-text-secondary)", lineHeight: 1.5, marginBottom: 10 }}>
                      {article.snippet}
                    </div>

                    {/* Bottom */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", gap: 10, fontSize: 10, color: "var(--color-text-tertiary)" }}>
                        <span>♡ {article.likes}</span>
                        <span>↗ {article.shares}</span>
                        <span>💬 {article.comments}</span>
                      </div>
                      <button
                        onClick={() => handleSendToSite(article)}
                        disabled={isSent}
                        style={{
                          padding: "7px 18px",
                          background: isSent ? "#27AE60" : accentColor,
                          color: "#fff",
                          border: "none",
                          borderRadius: 7,
                          fontSize: 11,
                          fontWeight: 500,
                          cursor: isSent ? "default" : "pointer",
                          fontFamily: "inherit",
                          transition: "background .15s, transform .1s",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {isSent ? "✓ נשגר" : "שגר לאתר ↗"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Published site preview */}
          <div style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>
                באתר דיסקונט — כתבו עלינו
              </span>
              <span style={{ fontSize: 11, color: accentColor, fontWeight: 500 }}>
                {publishedCount} כתבות פעילות
              </span>
            </div>

            {/* Site frame */}
            <div style={{ border: "0.5px solid var(--color-border-tertiary)", borderRadius: 10, overflow: "hidden" }}>
              {/* Browser bar */}
              <div style={{
                background: "var(--color-background-secondary)",
                padding: "6px 12px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                borderBottom: "0.5px solid var(--color-border-tertiary)",
              }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#FF5F57" }} />
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#FFBD2E" }} />
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#28CA41" }} />
                <div style={{ flex: 1, textAlign: "center", fontSize: 10, color: "var(--color-text-tertiary)" }}>
                  www.discountbank.co.il
                </div>
              </div>

              {/* Site tabs */}
              <div style={{ display: "flex", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                {["ראשי", "אודות", "כתבו עלינו", "צרו קשר"].map((tab, i) => (
                  <div
                    key={tab}
                    style={{
                      padding: "7px 14px",
                      fontSize: 10,
                      color: i === 2 ? accentColor : "var(--color-text-tertiary)",
                      borderBottom: i === 2 ? `2px solid ${accentColor}` : "2px solid transparent",
                    }}
                  >
                    {tab}
                  </div>
                ))}
              </div>

              {/* Site content - published cards */}
              <div style={{ padding: 12, minHeight: 320, overflowY: "auto", maxHeight: 360 }}>
                {publishedCards.map((card, i) => (
                  <div
                    key={`${card.source}-${i}`}
                    style={{
                      border: "0.5px solid var(--color-border-tertiary)",
                      borderRadius: 8,
                      padding: "10px 12px",
                      marginBottom: 8,
                      animation: "tickerPopIn .3s ease",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
                      <div style={{
                        width: 24,
                        height: 24,
                        borderRadius: 5,
                        background: "var(--color-background-secondary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--color-text-tertiary)",
                      }}>
                        <SourceIcon type={card.icon} size={14} />
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "var(--color-text-primary)" }}>
                        {card.source}
                      </span>
                      <span style={{ fontSize: 10, color: "var(--color-text-tertiary)", marginLeft: "auto" }}>
                        {card.date}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-primary)", lineHeight: 1.35, marginBottom: 4 }}>
                      {card.headline}
                    </div>
                    <div style={{ fontSize: 10, color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
                      {card.snippet}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
