/** Color constants — single source of truth for all colors in the app */
export const Color = {
  // Base palette (light theme)
  White: "#FFFFFF",
  OffWhite: "#F9FAFB",
  LightGray: "#F3F4F6",
  Gray100: "#E5E7EB",
  Gray200: "#D1D5DB",
  Gray300: "#9CA3AF",
  Gray400: "#6B7280",
  Gray500: "#4B5563",
  Gray600: "#374151",
  Gray700: "#1F2937",
  Dark: "#111827",

  // Accent / Theme colors
  Orange: "#FF6B00",
  Blue: "#3B82F6",
  Purple: "#8B5CF6",
  Teal: "#14B8A6",
  Pink: "#EC4899",
  Green: "#10B981",

  // Semantic
  Success: "#27AE60",
  Danger: "#E05050",
  Info: "#4A6FA5",

  // Transparent variants
  AccentLight: "rgba(255, 107, 0, 0.06)",
  OverlayDark: "rgba(0, 0, 0, 0.5)",
} as const;

export type Color = (typeof Color)[keyof typeof Color];

/** Available user-selectable theme accent colors */
export const ThemeAccent = {
  Orange: "orange",
  Blue: "blue",
  Purple: "purple",
  Teal: "teal",
  Pink: "pink",
  Green: "green",
} as const;

export type ThemeAccent = (typeof ThemeAccent)[keyof typeof ThemeAccent];

/** Maps theme accent enum to actual color values */
export const accentColorMap: Record<ThemeAccent, Color> = {
  [ThemeAccent.Orange]: Color.Orange,
  [ThemeAccent.Blue]: Color.Blue,
  [ThemeAccent.Purple]: Color.Purple,
  [ThemeAccent.Teal]: Color.Teal,
  [ThemeAccent.Pink]: Color.Pink,
  [ThemeAccent.Green]: Color.Green,
};

/** Display labels for theme picker */
export const accentLabelMap: Record<ThemeAccent, string> = {
  [ThemeAccent.Orange]: "Orange",
  [ThemeAccent.Blue]: "Blue",
  [ThemeAccent.Purple]: "Purple",
  [ThemeAccent.Teal]: "Teal",
  [ThemeAccent.Pink]: "Pink",
  [ThemeAccent.Green]: "Green",
};
