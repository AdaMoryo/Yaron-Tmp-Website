import { useThemeContext } from "../theme";
import MetricsRow from "../components/MetricsRow";

export default function AudienceAnalysisPage() {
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
          <span className="panel-title">Audience Analysis</span>
          <span className="panel-sub">בנק דיסקונט · Q2 2025</span>
        </div>
        <div className="grid-2col">
          {/* Left */}
          <div className="grid-col">
            <div className="col-label">קהל: צרכני בנקאות דיגיטלית</div>
            <div className="score-big">74%</div>
            <div className="score-sub">חיובי כלפי בנקאות דיגיטלית</div>
            <div className="col-label">נושאים ספציפיים לקהל</div>
            {[
              { name: "Mobile experience", value: "88%", width: 88, hl: true },
              { name: "Security & privacy", value: "72%", width: 72, hl: false },
              { name: "Fee transparency", value: "58%", width: 58, hl: false },
              { name: "Customer support", value: "44%", width: 44, hl: false },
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
            <div className="col-label" style={{ marginTop: 14 }}>מדיה הנצרכת על ידי הקהל</div>
            {[
              { name: "Ynet / Walla", value: "78%", width: 78, hl: true },
              { name: "Instagram / TikTok", value: "64%", width: 64, hl: false },
              { name: "LinkedIn", value: "52%", width: 52, hl: false },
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

          {/* Right */}
          <div className="grid-col">
            <div className="col-label">סנטימנט ומובילי התייחסות</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
              <span style={{ padding: "3px 10px", borderRadius: 10, fontSize: 10, fontWeight: 500, background: `${accentColor}1A`, color: accentColor }}>Positive 74%</span>
              <span style={{ padding: "3px 10px", borderRadius: 10, fontSize: 10, fontWeight: 500, background: "var(--color-background-secondary)", color: "var(--color-text-tertiary)", border: "0.5px solid var(--color-border-tertiary)" }}>Neutral 18%</span>
              <span style={{ padding: "3px 10px", borderRadius: 10, fontSize: 10, fontWeight: 500, background: "rgba(173,173,173,.15)", color: "var(--color-text-secondary)" }}>Negative 8%</span>
            </div>
            <div className="col-label">מובילי ההתייחסות לקהל זה</div>
            {[
              { initial: "ד", name: "דנה בן גל", type: "משפיענית פיננסית", sent: "חיובי", reach: "240K", color: accentColor },
              { initial: "נ", name: "נועם לוי", type: "Tech influencer", sent: "חיובי", reach: "180K", color: "#ADADAD" },
              { initial: "ר", name: "רינת אבישי", type: "עיתונאית כלכלית", sent: "ניטרלי", reach: "410K", color: "#ADADAD" },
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
            <div className="col-label" style={{ marginTop: 14 }}>תובנות AI</div>
            <div className="insight">
              <div className="insight-title">קהל מעורב ביותר</div>
              <div className="insight-body">Mobile experience מוביל עם 88% עניין. השקעה באפליקציה = ROI ישיר על נרטיב.</div>
            </div>
            <div className="insight" style={{ borderLeftColor: "#ADADAD", background: "var(--color-background-secondary)" }}>
              <div className="insight-title">Fee transparency — חולשה</div>
              <div className="insight-body">58% מהקהל מוטרד מנושא העמלות. הזדמנות לבידול.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
