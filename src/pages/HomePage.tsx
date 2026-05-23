import MetricsRow from "../components/MetricsRow";

const metrics = [
  {
    label: "Media Reach",
    value: "54.7",
    arrow: "▲",
    color: "#27AE60",
    priority: "high" as const,
    tooltip: {
      title: "Media Reach",
      description: "חשיפה תקשורתית כוללת במיליונים. כולל עיתונות, דיגיטל וטלוויזיה.",
      details: [
        { label: "חודש קודם", value: "48.2" },
        { label: "שינוי", value: "+13%" },
      ],
    },
  },
  {
    label: "Engagement",
    value: "7.2",
    arrow: "▲",
    color: "#27AE60",
    priority: "medium" as const,
    tooltip: {
      title: "Engagement",
      description: "שיעור מעורבות ממוצע באחוזים על פני כל הפלטפורמות.",
      details: [
        { label: "שיא", value: "9.1" },
        { label: "ממוצע שנתי", value: "6.4" },
      ],
    },
  },
  {
    label: "Press Releases",
    value: "43",
    arrow: "▼",
    color: "#E05050",
    priority: "high" as const,
    tooltip: {
      title: "Press Releases",
      description: "מספר הודעות לעיתונות שפורסמו החודש. ירידה לעומת החודש הקודם.",
      details: [
        { label: "חודש קודם", value: "51" },
        { label: "שינוי", value: "-16%" },
      ],
    },
  },
  {
    label: "Share of Voice",
    value: "28.3",
    arrow: "▲",
    color: "#27AE60",
    priority: "medium" as const,
    tooltip: {
      title: "Share of Voice",
      description: "נתח הקול שלנו מתוך כלל השיח בקטגוריה.",
      details: [
        { label: "מתחרה מוביל", value: "31.2%" },
        { label: "פער", value: "-2.9%" },
      ],
    },
  },
  {
    label: "Brand Sentiment",
    value: "85",
    arrow: "▲",
    color: "#27AE60",
    priority: "medium" as const,
    tooltip: {
      title: "Brand Sentiment",
      description: "ציון סנטימנט מותגי כולל. מבוסס על ניתוח NLP של אזכורים.",
      details: [
        { label: "חיובי", value: "72%" },
        { label: "ניטרלי", value: "18%" },
        { label: "שלילי", value: "10%" },
      ],
    },
  },
  {
    label: "Media Mentions",
    value: "4.1K",
    arrow: "▲",
    color: "#27AE60",
    priority: "low" as const,
    tooltip: {
      title: "Media Mentions",
      description: "סך האזכורים התקשורתיים ב-30 הימים האחרונים.",
      details: [
        { label: "דיגיטל", value: "2.8K" },
        { label: "מסורתי", value: "1.3K" },
      ],
    },
  },
  {
    label: "Tone Score",
    value: "89",
    arrow: "▲",
    color: "#27AE60",
    priority: "low" as const,
    tooltip: {
      title: "Tone Score",
      description: "ציון הטון הכולל — מודד את האופן שבו המותג מוצג בתקשורת.",
      details: [
        { label: "חודש קודם", value: "84" },
        { label: "שינוי", value: "+5" },
      ],
    },
  },
  {
    label: "Overall Index",
    value: "81.6",
    arrow: "▲",
    color: "rgba(255,255,255,.9)",
    highlight: true,
    tooltip: {
      title: "Overall Index",
      description: "מדד כולל המשקלל את כל הפרמטרים — חשיפה, סנטימנט, מעורבות ונתח קול.",
      details: [
        { label: "חודש קודם", value: "76.8" },
        { label: "שינוי", value: "+4.8" },
      ],
    },
  },
];

export default function HomePage() {
  return (
    <div>
      <MetricsRow metrics={metrics} />
    </div>
  );
}
