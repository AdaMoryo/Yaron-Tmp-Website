import { useState, useRef, useEffect } from "react";
import { useThemeContext } from "../theme";
import MetricsRow from "../components/MetricsRow";

type ViewState = "send" | "result";
type FeedTab = "all" | "digital" | "tv" | "press";

const distributionLists = [
  { label: "עיתונות כלכלית", defaultChecked: true },
  { label: "עיתונות כללית", defaultChecked: true },
  { label: "טלוויזיה ורדיו", defaultChecked: false },
  { label: "מדיה דיגיטלית", defaultChecked: true },
  { label: "עיתונאים בינלאומיים", defaultChecked: false },
  { label: "אנליסטים", defaultChecked: false },
];

const languages = ["English", "العربية", "Français", "Español", "Deutsch", "Русский"];

const feedItems = [
  { icon: "tv", title: "דיסקונט משיק שירות Digital Banking חדשני", source: "כלכליסט TV · לפני 2 שעות", shares: "224", likes: "1.1K" },
  { icon: "web", title: "הבנק הדיגיטלי הגדול בישראל", source: "Ynet · לפני 4 שעות", shares: "89", likes: "543" },
  { icon: "press", title: "מסע הדיגיטציה של דיסקונט", source: "TheMarker · לפני יום", shares: "312", likes: "2K" },
  { icon: "radio", title: "חזון הבנק הדיגיטלי ל-2027", source: "גלגלץ · לפני יומיים", shares: "67", likes: "389" },
  { icon: "tg", title: "#דיסקונטדיגיטל — טרנד לאומי", source: "Telegram · לפני 3 ימים", shares: "445", likes: "1.8K" },
  { icon: "ig", title: 'קמפיין "הבנק שלך" — שיתופים', source: "Instagram · לפני 4 ימים", shares: "892", likes: "4.2K" },
  { icon: "x", title: "דיסקונט מוביל את הדיגיטציה", source: "X · לפני 5 ימים", shares: "234", likes: "1.3K" },
];

function FeedIcon({ type }: { type: string }) {
  switch (type) {
    case "tv":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
          <rect x="2" y="7" width="20" height="13" rx="2" />
          <path d="M16 2l-4 5-4-5" />
        </svg>
      );
    case "web":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20" />
        </svg>
      );
    case "press":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
          <path d="M4 4h16v16H4zM4 9h16M9 9v11" />
        </svg>
      );
    case "radio":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
          <rect x="2" y="9" width="20" height="12" rx="2" />
          <circle cx="8" cy="15" r="2" />
          <path d="M14 12h4M14 15h4M14 18h4" />
          <path d="M6 9l10-5" />
        </svg>
      );
    case "tg":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
          <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" />
        </svg>
      );
    case "ig":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 13, height: 13 }}>
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      );
    default:
      return null;
  }
}

export default function TrackitPage() {
  const [view, setView] = useState<ViewState>("send");
  const [langOpen, setLangOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<FeedTab>("all");
  const [checkedLists, setCheckedLists] = useState(
    distributionLists.map((d) => d.defaultChecked)
  );
  const langRef = useRef<HTMLDivElement>(null);

  const { accentColor } = useThemeContext();

  const selectedCount = checkedLists.filter(Boolean).length;
  const recipientCount = 247;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const metrics = [
    { label: "Media Reach", value: "54.7", arrow: "▲", color: "#27AE60", priority: "high" as const, tooltip: { title: "Media Reach", description: "חשיפה תקשורתית כוללת במיליונים. כולל עיתונות, דיגיטל וטלוויזיה.", details: [{ label: "חודש קודם", value: "48.2" }, { label: "שינוי", value: "+13%" }] } },
    { label: "Engagement", value: "7.2", arrow: "▲", color: "#27AE60", priority: "medium" as const, tooltip: { title: "Engagement", description: "שיעור מעורבות ממוצע באחוזים על פני כל הפלטפורמות.", details: [{ label: "שיא", value: "9.1" }, { label: "ממוצע שנתי", value: "6.4" }] } },
    { label: "Press Releases", value: "43", arrow: "▼", color: "#E05050", priority: "high" as const, tooltip: { title: "Press Releases", description: "מספר הודעות לעיתונות שפורסמו החודש. ירידה לעומת החודש הקודם.", details: [{ label: "חודש קודם", value: "51" }, { label: "שינוי", value: "-16%" }] } },
    { label: "Share of Voice", value: "28.3", arrow: "▲", color: "#27AE60", priority: "medium" as const, tooltip: { title: "Share of Voice", description: "נתח הקול שלנו מתוך כלל השיח בקטגוריה.", details: [{ label: "מתחרה מוביל", value: "31.2%" }, { label: "פער", value: "-2.9%" }] } },
    { label: "Brand Sentiment", value: "85", arrow: "▲", color: "#27AE60", priority: "medium" as const, tooltip: { title: "Brand Sentiment", description: "ציון סנטימנט מותגי כולל. מבוסס על ניתוח NLP של אזכורים.", details: [{ label: "חיובי", value: "72%" }, { label: "ניטרלי", value: "18%" }, { label: "שלילי", value: "10%" }] } },
    { label: "Media Mentions", value: "4.1K", arrow: "▲", color: "#27AE60", priority: "low" as const, tooltip: { title: "Media Mentions", description: "סך האזכורים התקשורתיים ב-30 הימים האחרונים.", details: [{ label: "דיגיטל", value: "2.8K" }, { label: "מסורתי", value: "1.3K" }] } },
    { label: "Tone Score", value: "89", arrow: "▲", color: "#27AE60", priority: "low" as const, tooltip: { title: "Tone Score", description: "ציון הטון הכולל — מודד את האופן שבו המותג מוצג בתקשורת.", details: [{ label: "חודש קודם", value: "84" }, { label: "שינוי", value: "+5" }] } },
    { label: "Overall Index", value: "81.6", arrow: "▲", color: "rgba(255,255,255,.9)", highlight: true, tooltip: { title: "Overall Index", description: "מדד כולל המשקלל את כל הפרמטרים — חשיפה, סנטימנט, מעורבות ונתח קול.", details: [{ label: "חודש קודם", value: "76.8" }, { label: "שינוי", value: "+4.8" }] } },
  ];

  function handleSend() {
    setView("result");
  }

  function handleNewMessage() {
    setView("send");
  }

  function toggleList(index: number) {
    setCheckedLists((prev) => prev.map((v, i) => (i === index ? !v : v)));
  }

  return (
    <div>
      <MetricsRow metrics={metrics} />

      {/* Main panel */}
      <div className="panel">
        {/* Send View */}
        {view === "send" && (
          <div>
            {/* Steps bar */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr" }}>
              {[
                { num: 1, label: "כתיבת ההודעה" },
                { num: 2, label: "תפוצת ההודעה" },
                { num: 3, label: "שליחת ההודעה" },
              ].map((step, i) => (
                <div
                  key={step.num}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "20px 28px",
                    borderRight: i < 2 ? "0.5px solid var(--color-border-tertiary)" : "none",
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      background: accentColor,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 22,
                      fontWeight: 400,
                      color: "#fff",
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)" }}>
                    {step.label}
                  </div>
                </div>
              ))}
            </div>

            {/* 3-column send form */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", minHeight: 340 }}>
              {/* Column 1: Message writing */}
              <div style={{ padding: 24, borderRight: "0.5px solid var(--color-border-tertiary)", borderTop: "0.5px solid var(--color-border-tertiary)", display: "flex", flexDirection: "column" }}>
                <div className="col-label">כותרת ההודעה</div>
                <input
                  type="text"
                  placeholder="הזן כותרת..."
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "9px 12px",
                    border: "0.5px solid var(--color-border-secondary)",
                    borderRadius: 8,
                    fontSize: 13,
                    color: "var(--color-text-primary)",
                    background: "var(--color-background-primary)",
                    fontFamily: "inherit",
                    marginBottom: 10,
                  }}
                />
                <div className="col-label">גוף ההודעה</div>
                <textarea
                  rows={5}
                  placeholder="כתוב את ההודעה כאן..."
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "9px 12px",
                    border: "0.5px solid var(--color-border-secondary)",
                    borderRadius: 8,
                    fontSize: 13,
                    color: "var(--color-text-primary)",
                    background: "var(--color-background-primary)",
                    fontFamily: "inherit",
                    resize: "none",
                    marginBottom: 10,
                  }}
                />
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <button style={aiButtonStyle}>✦ תקן</button>
                  <button style={aiButtonStyle}>✎ נסח מחדש</button>
                  <div ref={langRef} style={{ position: "relative" }}>
                    <button style={aiButtonStyle} onClick={() => setLangOpen(!langOpen)}>
                      🌐 תרגם ▾
                    </button>
                    {langOpen && (
                      <div
                        style={{
                          position: "absolute",
                          top: "calc(100% + 4px)",
                          left: 0,
                          background: "var(--color-background-primary)",
                          border: "0.5px solid var(--color-border-secondary)",
                          borderRadius: 8,
                          zIndex: 10,
                          minWidth: 120,
                          overflow: "hidden",
                        }}
                      >
                        {languages.map((lang) => (
                          <div
                            key={lang}
                            onClick={() => setLangOpen(false)}
                            style={{
                              padding: "7px 14px",
                              fontSize: 12,
                              cursor: "pointer",
                              color: "var(--color-text-primary)",
                            }}
                          >
                            {lang}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Column 2: Distribution lists */}
              <div style={{ padding: 24, borderRight: "0.5px solid var(--color-border-tertiary)", borderTop: "0.5px solid var(--color-border-tertiary)", display: "flex", flexDirection: "column" }}>
                <div className="col-label">בחר רשימות תפוצה</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16, flex: 1 }}>
                  {distributionLists.map((item, i) => (
                    <label
                      key={item.label}
                      style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "var(--color-text-primary)", cursor: "pointer" }}
                    >
                      <input
                        type="checkbox"
                        checked={checkedLists[i]}
                        onChange={() => toggleList(i)}
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
                <div style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>
                  {selectedCount} רשימות · {recipientCount} נמענים
                </div>
              </div>

              {/* Column 3: Send summary */}
              <div style={{ padding: 24, borderTop: "0.5px solid var(--color-border-tertiary)", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1, textAlign: "center" }}>
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: "50%",
                      background: `${accentColor}14`,
                      border: `1.5px solid ${accentColor}33`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px",
                    }}
                  >
                    <span style={{ fontSize: 28, color: accentColor }}>✉</span>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 6 }}>
                    מוכן לשליחה
                  </div>
                  <div style={{ fontSize: 12, color: "var(--color-text-tertiary)", marginBottom: 4 }}>
                    {recipientCount} נמענים · {selectedCount} רשימות
                  </div>
                  <div style={{ fontSize: 12, color: "var(--color-text-tertiary)" }}>
                    עברית + 2 תרגומים
                  </div>
                </div>
                <div style={{ marginTop: "auto", paddingTop: 16 }}>
                  <button
                    onClick={handleSend}
                    style={{
                      padding: "9px 20px",
                      borderRadius: 8,
                      fontSize: 11,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      background: accentColor,
                      color: "#fff",
                      border: "none",
                      width: "100%",
                    }}
                  >
                    שלח עכשיו ✉
                  </button>
                  <div style={{ textAlign: "center", marginTop: 8 }}>
                    <button
                      style={{
                        padding: "9px 20px",
                        borderRadius: 8,
                        fontSize: 11,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        cursor: "pointer",
                        fontFamily: "inherit",
                        background: "transparent",
                        color: "var(--color-text-secondary)",
                        border: "0.5px solid var(--color-border-secondary)",
                        width: "100%",
                      }}
                    >
                      שמור טיוטה
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Result View */}
        {view === "result" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 360 }}>
            {/* Left: Result summary */}
            <div style={{ padding: "28px 24px", borderRight: "0.5px solid var(--color-border-tertiary)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "rgba(39,174,96,.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontSize: 20, color: "#27AE60" }}>✓</span>
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "#27AE60" }}>נשלח בהצלחה</div>
                  <div style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>247 נמענים · לפני רגע</div>
                </div>
              </div>

              {/* Stats */}
              <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
                {[
                  { val: "25.6", label: "Tracking Score" },
                  { val: "56", label: "Pick-ups" },
                  { val: "12.4", label: "Reach Score" },
                ].map((s) => (
                  <div key={s.label} style={{ flex: 1, background: "var(--color-background-secondary)", borderRadius: 8, padding: "12px 14px" }}>
                    <div style={{ fontSize: 26, fontWeight: 400, color: "var(--color-text-primary)", letterSpacing: -1, fontFamily: "'Arial Narrow', Arial, sans-serif" }}>
                      {s.val}<span style={{ fontSize: 11, color: "#27AE60", marginLeft: 2 }}>▲</span>
                    </div>
                    <div style={{ fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-text-tertiary)", marginTop: 3 }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 4 }}>
                דיסקונט משיק שירות Digital Banking
              </div>
              <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", marginBottom: 12 }}>
                נשלח ל: עיתונות כלכלית, עיתונות כללית, מדיה דיגיטלית
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                  padding: 14,
                  background: "var(--color-background-secondary)",
                  borderRadius: 8,
                  marginBottom: 16,
                }}
              >
                בנק דיסקונט מכריז היום על השקת שירות Digital Banking חדשני המאפשר ללקוחות לנהל את כלל פעילותם הבנקאית מכל מקום בעולם...
              </div>
              <button
                onClick={handleNewMessage}
                style={{
                  padding: "9px 20px",
                  borderRadius: 8,
                  fontSize: 11,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  background: accentColor,
                  color: "#fff",
                  border: "none",
                }}
              >
                + הודעה חדשה
              </button>
            </div>

            {/* Right: Feed */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                <span style={{ fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-text-tertiary)" }}>
                  כלי תקשורת שפרסמו
                </span>
                <span style={{ fontSize: 12, fontWeight: 500, color: accentColor }}>56 pick-ups</span>
              </div>

              {/* Feed tabs */}
              <div style={{ display: "flex", padding: "0 16px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                {([
                  { key: "all", label: "הכל" },
                  { key: "digital", label: "דיגיטל" },
                  { key: "tv", label: "טלוויזיה" },
                  { key: "press", label: "עיתונות" },
                ] as { key: FeedTab; label: string }[]).map((tab) => (
                  <div
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    style={{
                      padding: "8px 10px",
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

              {/* Scrolling feed */}
              <div style={{ overflow: "hidden", height: 280 }}>
                <div className="trackit-feed-track">
                  {[...feedItems, ...feedItems].map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "10px 16px",
                        borderBottom: "0.5px solid var(--color-border-tertiary)",
                        cursor: "pointer",
                      }}
                    >
                      <div
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: 6,
                          background: "var(--color-background-secondary)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          color: "var(--color-text-tertiary)",
                        }}
                      >
                        <FeedIcon type={item.icon} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: 10, color: "var(--color-text-tertiary)", marginTop: 1 }}>
                          {item.source}
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                        <span style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>↗ {item.shares}</span>
                        <span style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>♥ {item.likes}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const aiButtonStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 5,
  padding: "5px 10px",
  border: "0.5px solid var(--color-border-secondary)",
  borderRadius: 6,
  fontSize: 10,
  cursor: "pointer",
  color: "var(--color-text-secondary)",
  background: "var(--color-background-secondary)",
  fontFamily: "inherit",
};
