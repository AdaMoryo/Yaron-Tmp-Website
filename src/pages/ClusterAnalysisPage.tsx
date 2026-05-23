import { useState } from "react";
import { useThemeContext } from "../theme";
import MetricsRow from "../components/MetricsRow";

const CLUSTERS = [
  { key: "tech", name: "Tech Adopters", size: "34% מהשיח · 1,420 משתתפים" },
  { key: "cons", name: "Conservative Users", size: "28% מהשיח · 1,170 משתתפים" },
  { key: "biz", name: "Business Owners", size: "22% מהשיח · 920 משתתפים" },
  { key: "youth", name: "Youth & Students", size: "16% מהשיח · 670 משתתפים" },
];

const CLUSTER_DATA: Record<string, { bars: { name: string; value: string; width: number; highlight: boolean }[] }> = {
  tech: { bars: [
    { name: "Digital innovation", value: "92%", width: 92, highlight: true },
    { name: "AI features", value: "84%", width: 84, highlight: true },
    { name: "Fee concerns", value: "38%", width: 38, highlight: false },
    { name: "Customer service", value: "52%", width: 52, highlight: false },
  ]},
  cons: { bars: [
    { name: "Branch access", value: "88%", width: 88, highlight: false },
    { name: "Personal service", value: "76%", width: 76, highlight: false },
    { name: "Digital fear", value: "62%", width: 62, highlight: false },
    { name: "Fee concerns", value: "72%", width: 72, highlight: false },
  ]},
  biz: { bars: [
    { name: "Business tools", value: "82%", width: 82, highlight: true },
    { name: "Credit access", value: "74%", width: 74, highlight: false },
    { name: "Efficiency", value: "68%", width: 68, highlight: false },
    { name: "Fees", value: "66%", width: 66, highlight: false },
  ]},
  youth: { bars: [
    { name: "Mobile first", value: "94%", width: 94, highlight: true },
    { name: "No fees", value: "88%", width: 88, highlight: false },
    { name: "Crypto interest", value: "54%", width: 54, highlight: false },
    { name: "ESG values", value: "48%", width: 48, highlight: false },
  ]},
};

export default function ClusterAnalysisPage() {
  const [activeCluster, setActiveCluster] = useState("tech");
  const { accentColor } = useThemeContext();
  const data = CLUSTER_DATA[activeCluster];
  const clusterLabel = CLUSTERS.find((c) => c.key === activeCluster)?.name || "";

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
          <span className="panel-title">Cluster Analysis</span>
          <span className="panel-sub">בנק דיסקונט · Q2 2025</span>
        </div>
        <div className="grid-2col">
          {/* Left */}
          <div className="grid-col">
            <div className="col-label">Clusters זוהו</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
              {CLUSTERS.map((c) => (
                <div
                  key={c.key}
                  onClick={() => setActiveCluster(c.key)}
                  style={{
                    border: activeCluster === c.key ? `1.5px solid ${accentColor}` : "0.5px solid var(--color-border-tertiary)",
                    borderRadius: 8, padding: "10px 12px", cursor: "pointer", transition: "all .15s",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 3 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", display: "inline-block", marginRight: 5, background: activeCluster === c.key ? accentColor : "#ADADAD" }} />
                    {c.name}
                  </div>
                  <div style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>{c.size}</div>
                </div>
              ))}
            </div>
            <div className="col-label">{clusterLabel} — ניתוח</div>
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
          </div>

          {/* Right */}
          <div className="grid-col">
            <div className="col-label">ערכים ותמות מרכזיות</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
              {[
                { label: "חדשנות טכנולוגית", type: "Core value", color: accentColor },
                { label: "נוחות ומהירות", type: "Core value", color: accentColor },
                { label: "שקיפות", type: "Secondary", color: "#ADADAD" },
                { label: "אמינות", type: "Secondary", color: "#ADADAD" },
              ].map((v) => (
                <div key={v.label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: v.color, display: "inline-block", flexShrink: 0 }} />
                  <span style={{ color: "var(--color-text-primary)" }}>{v.label}</span>
                  <span style={{ marginLeft: "auto", color: v.color, fontSize: 11 }}>{v.type}</span>
                </div>
              ))}
            </div>
            <div className="col-label">השלמה עם מחקר פאנל</div>
            <div style={{ background: "var(--color-background-secondary)", borderRadius: 8, padding: "12px 14px", marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-primary)", marginBottom: 4 }}>Panel Study — Tech Adopters</div>
              <div style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>גיל 25-45 · השכלה גבוהה · עירוני · הכנסה בינונית-גבוהה</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
                <span style={{ padding: "3px 10px", borderRadius: 10, fontSize: 10, fontWeight: 500, background: `${accentColor}1A`, color: accentColor }}>נוח עם טכנולוגיה</span>
                <span style={{ padding: "3px 10px", borderRadius: 10, fontSize: 10, fontWeight: 500, background: "var(--color-background-secondary)", color: "var(--color-text-tertiary)", border: "0.5px solid var(--color-border-tertiary)" }}>מחפש ערך</span>
              </div>
            </div>
            <div className="insight">
              <div className="insight-title">Tech Adopters = מנוע הצמיחה</div>
              <div className="insight-body">34% מהשיח, סנטימנט גבוה. קהל שמוביל את הנרטיב הדיגיטלי.</div>
            </div>
            <div className="insight" style={{ borderLeftColor: "#ADADAD", background: "var(--color-background-secondary)" }}>
              <div className="insight-title">Conservative Users — הזדמנות</div>
              <div className="insight-body">28% מהשיח, סנטימנט נמוך. טיפול בחששות יכול להמיר לתומכים.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
