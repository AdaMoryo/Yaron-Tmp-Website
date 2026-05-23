import { useState } from "react";
import { useThemeContext } from "../theme";
import MetricsRow from "../components/MetricsRow";

const MESSAGES = [
  { key: "digital", name: '"הבנק הדיגיטלי של ישראל"', meta: "מקור: קמפיין TV · עולה ▲", width: 78 },
  { key: "customer", name: '"הלקוח במרכז"', meta: 'מקור: ראיון מנכ"ל · יציב →', width: 54 },
  { key: "future", name: '"עתיד הפיננסים"', meta: "מקור: כנס · עולה ▲", width: 42 },
  { key: "community", name: '"בנק הקהילה"', meta: "מקור: ESG campaign · יורד ▼", width: 22 },
];

export default function MessageResearchPage() {
  const [activeMsg, setActiveMsg] = useState("digital");
  const { accentColor } = useThemeContext();

  const metrics = [
    { label: "Active Studies", value: "12", arrow: "▲", color: accentColor, priority: "low" as const, tooltip: { title: "Active Studies", description: "מספר המחקרים הפעילים כרגע במערכת.", details: [{ label: "השבוע", value: "+2" }, { label: "ממוצע חודשי", value: "9.4" }] } },
    { label: "Sources Analyzed", value: "8.4K", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Sources Analyzed", description: "סך המקורות שנותחו ב-30 הימים האחרונים.", details: [{ label: "מדיה חברתית", value: "4.2K" }, { label: "עיתונות", value: "2.1K" }] } },
    { label: "Thought Leaders", value: "34", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Thought Leaders", description: "מובילי דעה פעילים שזוהו בנושאים הנחקרים.", details: [{ label: "חיובי", value: "22" }, { label: "ניטרלי", value: "8" }] } },
    { label: "Positive Sentiment", value: "68%", arrow: "▲", color: accentColor, priority: "high" as const, tooltip: { title: "Positive Sentiment", description: "אחוז הסנטימנט החיובי מתוך כלל האזכורים.", details: [{ label: "חודש קודם", value: "63%" }, { label: "שינוי", value: "+5%" }] } },
    { label: "Clusters Mapped", value: "6", arrow: "→", color: "#ADADAD", priority: "low" as const, tooltip: { title: "Clusters Mapped", description: "מספר אשכולות הנושא שמופו. יציב.", details: [{ label: "ממוצע גודל", value: "1.4K" }, { label: "חדשים", value: "0" }] } },
    { label: "Key Messengers", value: "24", arrow: "▲", color: accentColor, priority: "medium" as const, tooltip: { title: "Key Messengers", description: "שליחי מפתח שמפיצים את הנרטיבים המרכזיים.", details: [{ label: "חדשים השבוע", value: "+3" }, { label: "Reach ממוצע", value: "180K" }] } },
    { label: "Panel Studies", value: "3", arrow: "▲", color: accentColor, priority: "low" as const, tooltip: { title: "Panel Studies", description: "מחקרי פאנל פעילים — סקרים ומחקרי עומק.", details: [{ label: "משיבים", value: "1,240" }, { label: "שיעור תגובה", value: "34%" }] } },
    { label: "Overall Index", value: "81", arrow: "▲", color: "rgba(255,255,255,.8)", highlight: true, tooltip: { title: "Overall Index", description: "מדד כולל המשקלל את כל הפרמטרים — סנטימנט, נוכחות, השפעה ומגמה.", details: [{ label: "חודש קודם", value: "76" }, { label: "שינוי", value: "+5" }] } },
  ];

  return (
    <div>
      <MetricsRow metrics={metrics} />
      <div className="panel">
        <div className="panel-hdr">
          <span className="panel-title">Message Research</span>
          <span className="panel-sub">בנק דיסקונט · Q2 2025</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "240px 1fr 220px", minHeight: 400 }}>
          {/* Column 1: Messages */}
          <div style={{ padding: 16, borderRight: "0.5px solid var(--color-border-tertiary)" }}>
            <div className="col-label">מסרים פעילים</div>
            {MESSAGES.map((m) => (
              <div
                key={m.key}
                onClick={() => setActiveMsg(m.key)}
                style={{
                  border: activeMsg === m.key ? `1.5px solid ${accentColor}` : "0.5px solid var(--color-border-tertiary)",
                  background: activeMsg === m.key ? "var(--color-accent-light)" : "transparent",
                  borderRadius: 8, padding: "10px 13px", marginBottom: 8, cursor: "pointer",
                  transition: "border-color .15s",
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 3 }}>{m.name}</div>
                <div style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>{m.meta}</div>
                <div style={{ height: 3, background: "var(--color-background-secondary)", borderRadius: 2, marginTop: 6 }}>
                  <div style={{ height: 3, borderRadius: 2, width: `${m.width}%`, background: activeMsg === m.key ? accentColor : "#ADADAD" }} />
                </div>
              </div>
            ))}
          </div>

          {/* Column 2: Message Detail */}
          <div style={{ padding: 16, borderRight: "0.5px solid var(--color-border-tertiary)" }}>
            <div className="col-label">"הבנק הדיגיטלי של ישראל" — התפשטות</div>
            <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
              {[
                { val: "72%", label: "Penetration", color: accentColor },
                { val: "1,240", label: "Mentions", color: "var(--color-text-primary)" },
                { val: "4.2", label: "Virality", color: accentColor },
              ].map((s) => (
                <div key={s.label} style={{ flex: 1, background: "var(--color-background-secondary)", borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ fontSize: 22, fontWeight: 400, color: s.color, fontFamily: "'Arial Narrow', Arial, sans-serif" }}>{s.val}</div>
                  <div style={{ fontSize: 9, letterSpacing: ".07em", textTransform: "uppercase", color: "var(--color-text-tertiary)", marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div className="col-label">סנטימנט כלפי המסר לאורך זמן</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                { period: "Q1 2025 — השקה", sub: "54% חיובי · 1.2M reach" },
                { period: "Q2 2025 — צמיחה", sub: "68% חיובי · 2.8M reach" },
                { period: "Q3 2025 — תחזית", sub: "72%+ חיובי אם מגבירים תדירות" },
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: accentColor, marginTop: 3 }} />
                    {i < 2 && <div style={{ width: 1, height: 16, background: "var(--color-border-tertiary)", margin: "2px 0 2px 3.5px" }} />}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--color-text-primary)" }}>{t.period}</div>
                    <div style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>{t.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-label" style={{ marginTop: 14 }}>תובנות</div>
            <div className="insight">
              <div className="insight-title">מסר חודר</div>
              <div className="insight-body">72% חדירה תוך רבעון — מעל הממוצע הענפי של 50%.</div>
            </div>
            <div className="insight" style={{ borderLeftColor: "#ADADAD", background: "var(--color-background-secondary)" }}>
              <div className="insight-title">תדירות קריטית</div>
              <div className="insight-body">ירידה בחשיפה פוגעת בשימור. מומלץ להגביר בQ3.</div>
            </div>
          </div>

          {/* Column 3: Message Carriers */}
          <div style={{ padding: 16 }}>
            <div className="col-label">מעבירי המסר המרכזיים</div>
            {[
              { initial: "ט", name: "ערוץ 12", type: "טלוויזיה", sent: "חיובי", reach: "2.1M", color: accentColor },
              { initial: "כ", name: "כלכליסט", type: "עיתונות", sent: "ניטרלי", reach: "1.2M", color: "#ADADAD" },
              { initial: "ד", name: "דנה בן גל", type: "משפיענית", sent: "חיובי", reach: "240K", color: accentColor },
              { initial: "ל", name: "לינקדאין", type: "רשת מקצועית", sent: "ניטרלי", reach: "180K", color: "#ADADAD" },
            ].map((p) => (
              <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: "white", flexShrink: 0 }}>{p.initial}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-primary)" }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>{p.type}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: p.sent === "חיובי" ? accentColor : "#ADADAD" }}>{p.sent}</div>
                  <div style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>{p.reach}</div>
                </div>
              </div>
            ))}
            <div className="col-label" style={{ marginTop: 14 }}>השוואת מסרים</div>
            {[
              { name: "דיגיטלי", value: "78%", width: 78, hl: true },
              { name: "לקוח במרכז", value: "54%", width: 54, hl: false },
              { name: "עתיד פיננסים", value: "42%", width: 42, hl: false },
              { name: "בנק קהילה", value: "22%", width: 22, hl: false },
            ].map((b) => (
              <div key={b.name} style={{ marginBottom: 9 }}>
                <div style={{ fontSize: 11, color: "var(--color-text-primary)", marginBottom: 3, display: "flex", justifyContent: "space-between" }}>
                  <span>{b.name}</span><span style={{ color: b.hl ? accentColor : "inherit" }}>{b.value}</span>
                </div>
                <div style={{ height: 6, background: "var(--color-background-secondary)", borderRadius: 3 }}>
                  <div style={{ height: 6, borderRadius: 3, width: `${b.width}%`, background: b.hl ? accentColor : "#ADADAD" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
