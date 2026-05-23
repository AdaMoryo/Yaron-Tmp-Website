import { useState, useEffect, useRef } from "react";
import { useThemeContext } from "../theme";
import MetricsRow from "../components/MetricsRow";

interface ReportField {
  id: string;
  lbl: string;
  icon: string;
  type: "text" | "select" | "textarea";
  ph?: string;
  opts?: string[];
  full?: boolean;
}

interface Report {
  id: string;
  cat: string;
  name: string;
  freq: string;
  icon: string;
  desc: string;
  fields: ReportField[];
}

const REPORTS: Report[] = [
  { id: "brand", cat: "brand", name: "Brand Report", freq: "On demand", icon: "ti-building-store", desc: "Brand conversation analysis — media, social & press",
    fields: [
      { id: "bn", lbl: "Brand Name", icon: "ti-building", type: "text", ph: "e.g. Discount Bank", full: true },
      { id: "tf", lbl: "Time Frame", icon: "ti-calendar", type: "select", opts: ["Last week", "Last month", "Quarter", "Year"] },
      { id: "ch", lbl: "Channels", icon: "ti-antenna", type: "select", opts: ["All", "Traditional", "Social", "Both"] },
      { id: "fc", lbl: "Special Focus", icon: "ti-focus", type: "text", ph: "Campaign, topic...", full: true },
    ] },
  { id: "event", cat: "event", name: "Event Report", freq: "One-time", icon: "ti-alert-triangle", desc: "Deep analysis of a detected threat or opportunity",
    fields: [
      { id: "ed", lbl: "Event Description", icon: "ti-notes", type: "textarea", ph: "Describe the event...", full: true },
      { id: "ug", lbl: "Urgency", icon: "ti-flame", type: "select", opts: ["Very High", "High", "Medium", "Low"] },
      { id: "ch", lbl: "Channels", icon: "ti-antenna", type: "select", opts: ["All", "Traditional", "Social", "Telegram"] },
    ] },
  { id: "competitive", cat: "competitive", name: "Competitive Analysis", freq: "On demand", icon: "ti-chart-bar", desc: "Brand positioning vs competitors in the category",
    fields: [
      { id: "ob", lbl: "Our Brand", icon: "ti-building-store", type: "text", ph: "Discount Bank" },
      { id: "cp", lbl: "Competitors", icon: "ti-users", type: "text", ph: "Hapoalim, Leumi, Mizrahi" },
      { id: "tf", lbl: "Time Frame", icon: "ti-calendar", type: "select", opts: ["Last month", "Quarter", "Year"] },
      { id: "dm", lbl: "Dimensions", icon: "ti-adjustments", type: "select", opts: ["SOV + Sentiment", "Messages", "Narratives", "All"] },
    ] },
  { id: "spread", cat: "spread", name: "Message Spread", freq: "On demand", icon: "ti-share", desc: "Track how a message spreads — source, channels, reach & sentiment",
    fields: [
      { id: "ms", lbl: "The Message", icon: "ti-quote", type: "text", ph: "e.g. Digital banking revolution", full: true },
      { id: "or", lbl: "Origin", icon: "ti-speakerphone", type: "select", opts: ["Advertisement", "Interview", "Speech", "Conference", "Social post"] },
      { id: "tf", lbl: "Time Frame", icon: "ti-calendar", type: "select", opts: ["Last week", "Last month", "Quarter"] },
      { id: "br", lbl: "Related Brand", icon: "ti-building", type: "text", ph: "e.g. Discount Bank" },
    ] },
  { id: "sentiment", cat: "sentiment", name: "Public Mood", freq: "Weekly/Monthly", icon: "ti-wave-sine", desc: "Key narratives in the public — positive and negative",
    fields: [
      { id: "tp", lbl: "Topic / Domain", icon: "ti-tag", type: "text", ph: "Economy, banking...", full: true },
      { id: "au", lbl: "Audience", icon: "ti-users", type: "select", opts: ["General public", "Youth 18-35", "Business", "Executives"] },
      { id: "tf", lbl: "Time Frame", icon: "ti-calendar", type: "select", opts: ["Last week", "Last month", "Quarter"] },
    ] },
  { id: "messages", cat: "brand", name: "Message Detection", freq: "On demand", icon: "ti-message", desc: "Did a message penetrate the public?",
    fields: [
      { id: "ms", lbl: "Message to Check", icon: "ti-quote", type: "text", ph: "e.g. Digital banking", full: true },
      { id: "sc", lbl: "Message Source", icon: "ti-speakerphone", type: "select", opts: ["Advertisement", "Interview", "Speech", "Conference"] },
      { id: "tf", lbl: "Time Frame", icon: "ti-calendar", type: "select", opts: ["Last week", "Last month", "Quarter"] },
    ] },
  { id: "exec", cat: "exec", name: "Executive Reputation", freq: "Weekly", icon: "ti-user-star", desc: "Personal reputation tracking for senior executives",
    fields: [
      { id: "en", lbl: "Executive Name", icon: "ti-user", type: "text", ph: "Full name" },
      { id: "rl", lbl: "Role", icon: "ti-briefcase", type: "text", ph: "CEO / Chairman" },
      { id: "ch", lbl: "Channels", icon: "ti-antenna", type: "select", opts: ["All", "LinkedIn", "Media", "Social"] },
      { id: "tf", lbl: "Time Frame", icon: "ti-calendar", type: "select", opts: ["Last week", "Last month", "Quarter"] },
    ] },
  { id: "research", cat: "research", name: "Topic Research", freq: "One-time", icon: "ti-microscope", desc: "Deep analysis — audiences, thought leaders, sentiment",
    fields: [
      { id: "tp", lbl: "Research Topic", icon: "ti-search", type: "text", ph: "e.g. Digital Banking", full: true },
      { id: "dp", lbl: "Depth", icon: "ti-layers", type: "select", opts: ["Quick", "Standard", "In-depth"] },
      { id: "tf", lbl: "Time Frame", icon: "ti-calendar", type: "select", opts: ["1 month", "3 months", "1 year"] },
    ] },
  { id: "cyber", cat: "cyber", name: "Dark Web Scan", freq: "On demand", icon: "ti-shield", desc: "Search for organization mentions on the dark web",
    fields: [
      { id: "on", lbl: "Organization", icon: "ti-building", type: "text", ph: "Discount Bank" },
      { id: "kw", lbl: "Keywords", icon: "ti-key", type: "text", ph: "Optional" },
      { id: "st", lbl: "Scan Type", icon: "ti-scan", type: "select", opts: ["Quick", "Full", "Ongoing"] },
    ] },
];

const CATEGORIES = [
  { key: "all", label: "All Reports", icon: "ti-layout-grid" },
  { key: "brand", label: "Brand Reports", icon: "ti-building-store" },
  { key: "event", label: "Event Reports", icon: "ti-alert-triangle" },
  { key: "research", label: "Research", icon: "ti-microscope" },
  { key: "competitive", label: "Competitive", icon: "ti-chart-bar" },
  { key: "sentiment", label: "Public Mood", icon: "ti-wave-sine" },
  { key: "spread", label: "Message Spread", icon: "ti-share" },
  { key: "exec", label: "Executive Rep.", icon: "ti-user-star" },
  { key: "cyber", label: "Cyber", icon: "ti-shield" },
];


// Demo report generators
function toolbar(title: string) {
  return { title, date: new Date().toLocaleDateString("en-GB") };
}

function generateDemoReport(report: Report, params: string[]): { toolbar: { title: string; date: string }; kpis: { val: string; lbl: string; trend: string; og?: boolean }[]; sections: { label: string; full?: boolean; content: React.ReactNode }[] } {
  const demos: Record<string, (p: string[]) => ReturnType<typeof generateDemoReport>> = {
    brand: (p) => {
      const b = p[0] || "Discount Bank";
      return {
        toolbar: toolbar("Brand Report — " + b),
        kpis: [
          { val: "82", lbl: "Brand Score", trend: "▲ +4.2 vs last quarter", og: true },
          { val: "41.2%", lbl: "Share of Voice", trend: "▲ +3.1%" },
          { val: "91%", lbl: "Sentiment", trend: "Positive tone", og: true },
          { val: "4.8K", lbl: "Mentions", trend: "Last 30 days" },
        ],
        sections: [
          { label: "SOV by Channel", content: <BarChart items={[{ label: "Digital", width: 76, og: true }, { label: "TV", width: 58 }, { label: "Print", width: 42 }, { label: "Radio", width: 28 }]} /> },
          { label: "Sentiment Breakdown", content: <div><div className="od-sent-row"><span className="od-pill od-pill-gg">Positive 61%</span><span className="od-pill od-pill-gr">Neutral 24%</span><span className="od-pill od-pill-og">Negative 15%</span></div><div style={{ marginTop: 10, fontSize: 11, color: "var(--color-text-tertiary)" }}>Main positive drivers: innovation, digital leadership<br />Main negative: fees, customer service</div></div> },
          { label: "Key Insights", full: true, content: <div><Insight title="Brand score at all-time high" body="Digital banking campaign drove 82 points — up 4.2 from last quarter. Momentum is strong." /><Insight title="SOV leadership" body="41.2% SOV — 9.5% ahead of nearest competitor. Advantage widening." /><Insight title="Negative narrative watch" body="15% negative mentions around fees. Monitor and prepare response if it rises above 20%." /></div> },
        ],
      };
    },
    event: () => ({
      toolbar: toolbar("Event Report — Alert Detected"),
      kpis: [
        { val: "High", lbl: "Threat Level", trend: "Immediate attention", og: true },
        { val: "2.4K", lbl: "Mentions", trend: "Last 48 hours", og: true },
        { val: "72%", lbl: "Negative Tone", trend: "Above threshold", og: true },
        { val: "340K", lbl: "Potential Reach", trend: "If unmanaged" },
      ],
      sections: [
        { label: "Spread Timeline", content: <Timeline items={[{ src: "Day 1 — Twitter/X origin", sub: "Single post · 12K impressions", active: true }, { src: "Day 2 — Picked up by news", sub: "3 articles · 180K reach", active: true }, { src: "Day 3 — Fading or escalating", sub: "Depends on response", active: false }]} /> },
        { label: "Recommended Actions", content: <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}><ActionItem num="01" text="Issue brief statement within 4 hours acknowledging the situation" highlight /><ActionItem num="02" text="Brief key journalists before the story spreads further" highlight /><ActionItem num="03" text="Monitor every 2 hours and escalate if reach exceeds 500K" /></div> },
        { label: "Key Insights", full: true, content: <div><Insight title="Early intervention window" body="Event is in early spread phase. A clear response in the next 4 hours can limit reach significantly." /><Insight title="Journalist briefing critical" body="3 key journalists have engaged with the content. Direct outreach recommended immediately." /></div> },
      ],
    }),
    competitive: () => ({
      toolbar: toolbar("Competitive Analysis — Banking Sector"),
      kpis: [
        { val: "41.2%", lbl: "Our SOV", trend: "▲ +3.1% vs last quarter", og: true },
        { val: "#1", lbl: "Rank", trend: "Category leader", og: true },
        { val: "9.5%", lbl: "SOV Lead", trend: "vs nearest competitor" },
        { val: "82", lbl: "Brand Score", trend: "Highest in category", og: true },
      ],
      sections: [
        { label: "Share of Voice Comparison", content: <BarChart items={[{ label: "Discount", width: 82, og: true }, { label: "Hapoalim", width: 67 }, { label: "Leumi", width: 58 }, { label: "Mizrahi", width: 36 }, { label: "One Zero", width: 20 }, { label: "Pepper", width: 14 }]} /> },
        { label: "Brand Score vs Competitors", content: <CompTable items={[{ name: "Discount Bank", score: "82", hl: true }, { name: "Hapoalim", score: "78" }, { name: "Leumi", score: "74" }, { name: "Mizrahi", score: "67" }, { name: "One Zero", score: "65" }]} /> },
        { label: "Key Insights", full: true, content: <div><Insight title="Category leadership" body="Discount leads both SOV and Brand Score — a rare dual advantage in the banking sector." /><Insight title="Digitalization narrative wins" body="Discount owns the digital banking narrative. Competitors are 6–18 months behind in public perception." /><Insight title="Watch One Zero" body="One Zero growing fast at 65 Brand Score and +12% SOV. Could challenge Discount's digital position." /></div> },
      ],
    }),
    spread: (p) => {
      const m = p[0] || "Digital banking revolution";
      return {
        toolbar: toolbar(`Message Spread — "${m}"`),
        kpis: [
          { val: "4.2M", lbl: "Total Reach", trend: "▲ +38% vs baseline", og: true },
          { val: "847", lbl: "Mentions", trend: "Last 30 days" },
          { val: "72%", lbl: "Penetration", trend: "Target audience", og: true },
          { val: "6.4", lbl: "Virality Score", trend: "High momentum", og: true },
        ],
        sections: [
          { label: "Spread Timeline", content: <Timeline items={[{ src: "Day 1 — TV interview origin", sub: "N12 · 240K reach", active: true }, { src: "Day 2 — Press pickup", sub: "TheMarker, Calcalist · 1.1M", active: true }, { src: "Day 3 — Social amplification", sub: "3,400 shares · 2.8M reach", active: true }, { src: "Day 5 — Telegram + forums", sub: "Secondary spread · fading", active: false }]} /> },
          { label: "Spread by Channel", content: <BarChart items={[{ label: "Social", width: 88, og: true }, { label: "Press", width: 72, og: true }, { label: "TV", width: 55 }, { label: "Radio", width: 34 }, { label: "Telegram", width: 28 }, { label: "Forums", width: 18 }]} /> },
          { label: "Key Insights", full: true, content: <div><Insight title="High penetration" body="72% of target audience encountered the message within 5 days. TV interview was the ignition point." /><Insight title="Social is the main amplifier" body="88% of spread via social. Activate influencers proactively next campaign." /><Insight title="Negative narrative watch" body="15% negative sentiment around fees. Proactive response recommended within 48 hours." /></div> },
        ],
      };
    },
    sentiment: (p) => {
      const t = p[0] || "Digital Economy";
      return {
        toolbar: toolbar("Public Mood — " + t),
        kpis: [
          { val: "68%", lbl: "Positive Mood", trend: "▲ +5% vs last month", og: true },
          { val: "12", lbl: "Active Narratives", trend: "Tracked topics" },
          { val: "3.2K", lbl: "Daily Mentions", trend: "Average" },
          { val: "82%", lbl: "Concern Index", trend: "Economy top issue" },
        ],
        sections: [
          { label: "Top Narratives", content: <div style={{ display: "flex", flexDirection: "column", gap: 8 }}><NarrativeRow name="Digital transformation" pill="Positive" positive /><NarrativeRow name="Cost of living" pill="Negative" /><NarrativeRow name="Financial stability" pill="Positive" positive /><NarrativeRow name="Bank fees" pill="Negative" /></div> },
          { label: "Mood by Channel", content: <BarChart items={[{ label: "Online news", width: 74, og: true }, { label: "Social media", width: 68, og: true }, { label: "TV", width: 62 }, { label: "Radio", width: 55 }, { label: "Forums", width: 44 }]} /> },
          { label: "Key Insights", full: true, content: <div><Insight title="Digital optimism rising" body="Public mood around digital banking is at a 12-month high. Window of opportunity for brand campaigns." /><Insight title="Cost of living remains top concern" body="Despite positive trends, 64% of public still mention cost of living as primary concern." /><Insight title="Bank fees narrative persistent" body="Banking fee concerns appear consistently — an industry-wide challenge requiring proactive messaging." /></div> },
        ],
      };
    },
    messages: (p) => {
      const m = p[0] || "We put the customer first";
      return {
        toolbar: toolbar(`Message Detection — "${m}"`),
        kpis: [
          { val: "67%", lbl: "Penetration Rate", trend: "Target audience", og: true },
          { val: "1,240", lbl: "Organic mentions", trend: "Past 30 days" },
          { val: "4.1", lbl: "Virality Score", trend: "Above average", og: true },
          { val: "78%", lbl: "Positive Tone", trend: "Message received well", og: true },
        ],
        sections: [
          { label: "Penetration by Audience", content: <BarChart items={[{ label: "Executives", width: 82, og: true }, { label: "Business", width: 74, og: true }, { label: "General", width: 67 }, { label: "Youth", width: 52 }, { label: "Seniors", width: 38 }]} /> },
          { label: "How Message Was Received", content: <div><div className="od-sent-row"><span className="od-pill od-pill-gg">Authentic 78%</span><span className="od-pill od-pill-gr">Neutral 14%</span><span className="od-pill od-pill-og">Skeptical 8%</span></div><div style={{ marginTop: 10, fontSize: 11, color: "var(--color-text-tertiary)" }}>Message resonates strongest with executives and business audiences. Youth segment shows lower uptake — consider channel adjustment.</div></div> },
          { label: "Key Insights", full: true, content: <div><Insight title="Message is working" body="67% penetration in 30 days is above the 50% industry benchmark. Campaign is effective." /><Insight title="Authentic reception" body="78% found the message authentic — critical for brand trust in the banking sector." /><Insight title="Youth gap" body="Only 52% penetration with 18-35 age group. Recommend social-first content to close the gap." /></div> },
        ],
      };
    },
    exec: (p) => {
      const n = p[0] || "CEO Name";
      return {
        toolbar: toolbar("Executive Reputation — " + n),
        kpis: [
          { val: "88", lbl: "Reputation Score", trend: "▲ +6 this quarter", og: true },
          { val: "92%", lbl: "Positive Tone", trend: "Media coverage", og: true },
          { val: "1.8K", lbl: "Mentions", trend: "Last 30 days" },
          { val: "#3", lbl: "Industry Rank", trend: "Top banking executives" },
        ],
        sections: [
          { label: "Coverage by Channel", content: <BarChart items={[{ label: "LinkedIn", width: 88, og: true }, { label: "Business press", width: 76, og: true }, { label: "TV interviews", width: 62 }, { label: "Twitter/X", width: 54 }, { label: "Radio", width: 38 }]} /> },
          { label: "Topic Breakdown", content: <div style={{ display: "flex", flexDirection: "column", gap: 8 }}><TopicRow name="Innovation & Digital" pct="42%" highlight /><TopicRow name="Leadership & Strategy" pct="28%" /><TopicRow name="Sustainability" pct="18%" /><TopicRow name="Other" pct="12%" /></div> },
          { label: "Key Insights", full: true, content: <div><Insight title="Strong reputation momentum" body="Score of 88 is the highest recorded for a banking executive in Israel this year. Leadership in innovation narrative is driving results." /><Insight title="LinkedIn dominates" body="88% of professional reach comes via LinkedIn. Recommend increasing post frequency to 3x/week." /><Insight title="TV opportunity" body="Only 62% coverage via TV despite high brand relevance. One key interview per quarter could boost reach significantly." /></div> },
        ],
      };
    },
    research: (p) => {
      const t = p[0] || "Digital Banking";
      return {
        toolbar: toolbar("Topic Research — " + t),
        kpis: [
          { val: "8.4K", lbl: "Total Sources", trend: "Analyzed" },
          { val: "34", lbl: "Key Voices", trend: "Thought leaders", og: true },
          { val: "68%", lbl: "Positive", trend: "Overall sentiment", og: true },
          { val: "12", lbl: "Sub-topics", trend: "Identified" },
        ],
        sections: [
          { label: "Key Themes", content: <div style={{ display: "flex", flexDirection: "column", gap: 8 }}><ThemeRow name="AI in banking" status="▲ Trending" trending /><ThemeRow name="Mobile-first experience" status="▲ Trending" trending /><ThemeRow name="Security & privacy" status="— Stable" /><ThemeRow name="Fee transparency" status="⚠ Concern" trending /></div> },
          { label: "Top Thought Leaders", content: <div style={{ display: "flex", flexDirection: "column", gap: 7 }}><LeaderRow name="Prof. Amir Cohen" role="Academic" highlight /><LeaderRow name="Dana Ben-Gal" role="Influencer" /><LeaderRow name="Calcalist Editorial" role="Press" /><LeaderRow name="BoI Governor" role="Regulatory" /></div> },
          { label: "Key Insights", full: true, content: <div><Insight title="AI banking is the defining narrative" body="Conversation about AI in banking grew 340% in 12 months. Organizations leading this narrative will dominate brand perception." /><Insight title="Mobile-first is table stakes" body="86% of positive sentiment tied to mobile experience quality. Investment here has direct reputation impact." /><Insight title="Fee transparency is a liability" body="Fee-related negative mentions are rising. Proactive communication about fee structure could turn this into an advantage." /></div> },
        ],
      };
    },
    cyber: (p) => {
      const o = p[0] || "Discount Bank";
      return {
        toolbar: toolbar("Dark Web Scan — " + o),
        kpis: [
          { val: "3", lbl: "Mentions Found", trend: "Dark web activity", og: true },
          { val: "Low", lbl: "Threat Level", trend: "No critical findings" },
          { val: "2", lbl: "Data Leaks", trend: "Historical, resolved" },
          { val: "0", lbl: "Active Threats", trend: "No ongoing risks" },
        ],
        sections: [
          { label: "Findings Summary", content: <div style={{ display: "flex", flexDirection: "column", gap: 8 }}><FindingRow text="2 historical data references — resolved, no active risk" /><FindingRow text="1 forum mention of brand name — no sensitive data" /><FindingRow text="No active sale of customer data detected" /><FindingRow text="No leaked documents or credentials found" /></div> },
          { label: "Risk Assessment", content: <BarChart items={[{ label: "Data exposure", width: 8 }, { label: "Brand threat", width: 12 }, { label: "Credential risk", width: 5 }, { label: "Active threats", width: 0 }]} /> },
          { label: "Recommendations", full: true, content: <div><Insight title="Clean scan" body="No active threats detected. Organization's dark web posture is healthy at this time." /><Insight title="Ongoing monitoring recommended" body="Historical mentions suggest the organization has been previously targeted. Monthly scans recommended." /><Insight title="Credential hygiene" body="No leaked credentials found, but recommend periodic employee password audits as preventive measure." /></div> },
        ],
      };
    },
  };

  const fn = demos[report.id];
  if (fn) return fn(params);
  return { toolbar: toolbar(report.name), kpis: [], sections: [] };
}


// Sub-components for report rendering
function BarChart({ items }: { items: { label: string; width: number; og?: boolean }[] }) {
  const { accentColor } = useThemeContext();
  return (
    <div className="od-bar-chart">
      {items.map((item) => (
        <div key={item.label} className="od-bar-item">
          <div className="od-bar-lbl" style={item.og ? { color: accentColor, fontWeight: 500 } : undefined}>{item.label}</div>
          <div className="od-bar-bg"><div className={`od-bar-fill${item.og ? " og" : ""}`} style={{ width: `${item.width}%` }} /></div>
          <div className="od-bar-val">{item.width}%</div>
        </div>
      ))}
    </div>
  );
}

function Insight({ title, body }: { title: string; body: string }) {
  return (
    <div className="od-insight">
      <strong>{title}</strong> — {body}
    </div>
  );
}

function Timeline({ items }: { items: { src: string; sub: string; active: boolean }[] }) {
  return (
    <div className="od-tl">
      {items.map((item, i) => (
        <div key={i} className="od-tl-row">
          <div>
            <div className={`od-tl-dot${item.active ? "" : " g"}`} />
            {i < items.length - 1 && <div className="od-tl-line" />}
          </div>
          <div>
            <div className="od-tl-src">{item.src}</div>
            <div className="od-tl-sub">{item.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ActionItem({ num, text, highlight }: { num: string; text: string; highlight?: boolean }) {
  const { accentColor } = useThemeContext();
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 12 }}>
      <span style={{ color: highlight ? accentColor : "#ADADAD", fontWeight: 500, flexShrink: 0 }}>{num}</span>
      <span style={{ color: "var(--color-text-secondary)" }}>{text}</span>
    </div>
  );
}

function CompTable({ items }: { items: { name: string; score: string; hl?: boolean }[] }) {
  const { accentColor } = useThemeContext();
  return (
    <div>
      {items.map((item) => (
        <div key={item.name} className="od-comp-row">
          <div className={`od-comp-name${item.hl ? " hl" : ""}`}>{item.name}</div>
          <div style={{ fontSize: 13, fontWeight: item.hl ? 500 : 400, color: item.hl ? accentColor : "var(--color-text-secondary)" }}>{item.score}</div>
        </div>
      ))}
    </div>
  );
}

function NarrativeRow({ name, pill, positive }: { name: string; pill: string; positive?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11 }}>
      <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>{name}</span>
      <span className={`od-pill ${positive ? "od-pill-gg" : "od-pill-og"}`}>{pill}</span>
    </div>
  );
}

function TopicRow({ name, pct, highlight }: { name: string; pct: string; highlight?: boolean }) {
  const { accentColor } = useThemeContext();
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
      <span style={{ color: "var(--color-text-primary)" }}>{name}</span>
      <span style={{ color: highlight ? accentColor : "#ADADAD" }}>{pct}</span>
    </div>
  );
}

function ThemeRow({ name, status, trending }: { name: string; status: string; trending?: boolean }) {
  const { accentColor } = useThemeContext();
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11 }}>
      <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>{name}</span>
      <span style={{ color: trending ? accentColor : "#ADADAD", fontSize: 10 }}>{status}</span>
    </div>
  );
}

function LeaderRow({ name, role, highlight }: { name: string; role: string; highlight?: boolean }) {
  const { accentColor } = useThemeContext();
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
      <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>{name}</span>
      <span style={{ color: highlight ? accentColor : "#ADADAD" }}>{role}</span>
    </div>
  );
}

function FindingRow({ text }: { text: string }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 12 }}>
      <span style={{ color: "#ADADAD", fontWeight: 500, flexShrink: 0 }}>●</span>
      <span style={{ color: "var(--color-text-secondary)" }}>{text}</span>
    </div>
  );
}


// Main component
export default function OnDemandPage() {
  const { accentColor } = useThemeContext();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [activeCat, setActiveCat] = useState("all");
  const [currentReport, setCurrentReport] = useState<Report | null>(null);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [reportData, setReportData] = useState<ReturnType<typeof generateDemoReport> | null>(null);
  const [loading, setLoading] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const filteredReports = activeCat === "all" ? REPORTS : REPORTS.filter((r) => r.cat === activeCat);

  function selectReport(r: Report) {
    setCurrentReport(r);
    setFormValues({});
    setStep(2);
  }

  function goStep(n: 1 | 2 | 3) {
    setStep(n);
  }

  function handleGenerate() {
    if (!currentReport) return;
    const params = currentReport.fields.map((f) => formValues[f.id] || "");
    setStep(3);
    setLoading(true);
    setReportData(null);

    setTimeout(() => {
      setReportData(generateDemoReport(currentReport, params));
      setLoading(false);
    }, 2200);
  }

  useEffect(() => {
    if (loading && progressRef.current) {
      progressRef.current.style.animation = "none";
      void progressRef.current.offsetHeight;
      progressRef.current.style.animation = "od-prog 8s ease-out forwards";
    }
  }, [loading]);

  const metrics = [
    { label: "Engagement", value: "7.2", arrow: "▲", priority: "medium" as const, tooltip: { title: "Engagement", description: "שיעור מעורבות ממוצע על פני כל הפלטפורמות.", details: [{ label: "שיא", value: "9.1" }, { label: "ממוצע", value: "6.4" }] } },
    { label: "Press Releases", value: "43", arrow: "▼", priority: "high" as const, tooltip: { title: "Press Releases", description: "מספר הודעות לעיתונות שפורסמו החודש.", details: [{ label: "חודש קודם", value: "51" }, { label: "שינוי", value: "-16%" }] } },
    { label: "Sentiment", value: "85", arrow: "▲", priority: "medium" as const, tooltip: { title: "Sentiment", description: "ציון סנטימנט כולל מבוסס ניתוח שפה טבעית.", details: [{ label: "חיובי", value: "72%" }, { label: "שלילי", value: "8%" }] } },
    { label: "Pick-ups", value: "56", arrow: "▲", priority: "low" as const, tooltip: { title: "Pick-ups", description: "מספר הפיקאפים התקשורתיים — כתבות שנכתבו בעקבות הודעות לעיתונות.", details: [{ label: "שיעור פיקאפ", value: "130%" }, { label: "חודש קודם", value: "42" }] } },
    { label: "Tone Score", value: "91", arrow: "▲", priority: "low" as const, tooltip: { title: "Tone Score", description: "ציון הטון הכולל — מודד את האופן שבו המותג מוצג.", details: [{ label: "חודש קודם", value: "87" }, { label: "שינוי", value: "+4" }] } },
    { label: "Share of Voice", value: "28.3", arrow: "▲", priority: "high" as const, tooltip: { title: "Share of Voice", description: "נתח הקול שלנו מתוך כלל השיח בקטגוריה.", details: [{ label: "מתחרה מוביל", value: "31.2%" }, { label: "פער", value: "-2.9%" }] } },
    { label: "Ticker Live", value: "14", arrow: "", priority: "low" as const, tooltip: { title: "Ticker Live", description: "מספר הפריטים החיים כרגע בטיקר — עדכונים בזמן אמת.", details: [{ label: "היום", value: "14" }, { label: "אתמול", value: "11" }] } },
    { label: "Overall Index", value: "81.6", arrow: "▲", highlight: true, tooltip: { title: "Overall Index", description: "מדד כולל המשקלל את כל הפרמטרים.", details: [{ label: "חודש קודם", value: "76.8" }, { label: "שינוי", value: "+4.8" }] } },
  ];

  return (
    <div>
      <MetricsRow metrics={metrics} />

      {/* Main panel */}
      <div className="panel">
        {/* Steps bar */}
        <div className="od-steps-bar">
          {[
            { num: 1, label: "Select Report" },
            { num: 2, label: "Parameters" },
            { num: 3, label: "Report Ready" },
          ].map((s) => (
            <div key={s.num} className={`od-step${step === s.num ? " active" : ""}${s.num < step ? " done" : ""}`}>
              <div className="od-step-num" style={step === s.num ? { background: accentColor, color: "#fff" } : s.num < step ? { background: "#ADADAD", color: "#fff" } : undefined}>
                {s.num}
              </div>
              <div className="od-step-lbl">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Slides */}
        <div className="od-slides">
          {/* Step 1: Select Report */}
          {step === 1 && (
            <div className="od-s1-layout">
              <div className="od-sidebar">
                {CATEGORIES.map((cat) => (
                  <div
                    key={cat.key}
                    className={`od-cat-item${activeCat === cat.key ? " active" : ""}`}
                    onClick={() => setActiveCat(cat.key)}
                  >
                    <i className={`ti ${cat.icon}`} aria-hidden="true" />
                    {cat.label}
                  </div>
                ))}
              </div>
              <div className="od-grid-area">
                <div className="od-grid">
                  {filteredReports.map((r) => (
                    <div key={r.id} className="od-card" onClick={() => selectReport(r)}>
                      <div className="od-card-thumb">
                        <i className={`ti ${r.icon}`} aria-hidden="true" />
                      </div>
                      <div className="od-card-body">
                        <div className="od-card-name">{r.name}</div>
                        <div className="od-card-freq">{r.freq}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Parameters */}
          {step === 2 && currentReport && (
            <div>
              <div className="od-s2-top" style={{ background: accentColor }}>
                <div className="od-s2-top-left">
                  <div className="od-s2-icon">
                    <i className={`ti ${currentReport.icon}`} style={{ fontSize: 21, color: "white" }} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="od-s2-name">{currentReport.name}</div>
                    <div className="od-s2-desc">{currentReport.desc}</div>
                  </div>
                </div>
                <button className="od-s2-back" onClick={() => goStep(1)}>
                  <i className="ti ti-arrow-right" aria-hidden="true" /> Back
                </button>
              </div>
              <div className="od-s2-body">
                <div className="od-q-grid">
                  {currentReport.fields.map((f) => (
                    <div key={f.id} className={`od-q-card${f.full ? " full" : ""}`}>
                      <div className="od-q-card-lbl">
                        <i className={`ti ${f.icon}`} aria-hidden="true" />
                        {f.lbl}
                      </div>
                      {f.type === "select" ? (
                        <select
                          value={formValues[f.id] || f.opts?.[0] || ""}
                          onChange={(e) => setFormValues({ ...formValues, [f.id]: e.target.value })}
                        >
                          {f.opts?.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                      ) : f.type === "textarea" ? (
                        <textarea
                          placeholder={f.ph}
                          rows={3}
                          value={formValues[f.id] || ""}
                          onChange={(e) => setFormValues({ ...formValues, [f.id]: e.target.value })}
                        />
                      ) : (
                        <input
                          type="text"
                          placeholder={f.ph}
                          value={formValues[f.id] || ""}
                          onChange={(e) => setFormValues({ ...formValues, [f.id]: e.target.value })}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="od-q-footer">
                <button className="od-btn-gen" style={{ background: accentColor }} onClick={handleGenerate}>
                  <i className="ti ti-bolt" aria-hidden="true" /> Generate Report
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Report */}
          {step === 3 && (
            <div style={{ padding: "20px 28px" }}>
              {loading ? (
                <div className="od-loading-wrap">
                  <div className="od-heart-icon"><i className="ti ti-heart-filled" aria-hidden="true" /></div>
                  <div className="od-loading-txt">Generating {currentReport?.name}</div>
                  <div className="od-loading-sub">{formValues[currentReport?.fields[0]?.id || ""] || currentReport?.name}</div>
                  <div className="od-prog-bar"><div className="od-prog-fill" ref={progressRef} /></div>
                </div>
              ) : reportData ? (
                <div>
                  {/* Toolbar */}
                  <div className="od-rpt-toolbar">
                    <div>
                      <div className="od-rpt-title">{reportData.toolbar.title}</div>
                      <div className="od-rpt-meta">ifat On Demand · {reportData.toolbar.date}</div>
                    </div>
                    <div className="od-rpt-btns">
                      <button className="od-btn-sm"><i className="ti ti-download" aria-hidden="true" /> Download</button>
                      <button className="od-btn-sm"><i className="ti ti-share" aria-hidden="true" /> Share</button>
                      <button className="od-btn-sm od-btn-new" style={{ background: accentColor }} onClick={() => goStep(1)}>
                        <i className="ti ti-plus" aria-hidden="true" /> New
                      </button>
                    </div>
                  </div>

                  {/* KPIs */}
                  <div className="od-kpi-row">
                    {reportData.kpis.map((kpi) => (
                      <div key={kpi.lbl} className="od-kpi-card">
                        <div className="od-kpi-val">{kpi.val}</div>
                        <div className="od-kpi-lbl">{kpi.lbl}</div>
                        <div className={`od-kpi-trend${kpi.og ? " og" : ""}`}>{kpi.trend}</div>
                      </div>
                    ))}
                  </div>

                  {/* Report sections */}
                  <div className="od-rpt-grid">
                    {reportData.sections.map((sec) => (
                      <div key={sec.label} className={`od-rc${sec.full ? " full" : ""}`}>
                        <div className="od-rc-lbl">{sec.label}</div>
                        {sec.content}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
