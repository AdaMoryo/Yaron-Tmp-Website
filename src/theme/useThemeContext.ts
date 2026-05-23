import { useTheme } from "./ThemeContext";
import { accentColorMap, Color } from "./colors";

/**
 * useThemeContext — convenience hook that returns the current accent color
 * and pre-computed color variants for use in charts, inline styles, etc.
 */
export function useThemeContext() {
  const { accent, setAccent, hasChosenTheme, setHasChosenTheme } = useTheme();

  const accentColor = accentColorMap[accent];

  return {
    // Core
    accent,
    setAccent,
    hasChosenTheme,
    setHasChosenTheme,

    // Resolved color values
    accentColor,
    accentColorLight: `${accentColor}14`,      // ~8% opacity for fills
    accentColorMedium: `${accentColor}99`,     // ~60% opacity
    accentColorStrong: `${accentColor}D9`,     // ~85% opacity
    accentColorBorder: `${accentColor}80`,     // ~50% opacity

    // Semantic colors from enum (for charts & inline styles)
    colors: {
      success: Color.Success,
      danger: Color.Danger,
      info: Color.Info,
      textPrimary: Color.Gray700,
      textSecondary: Color.Gray500,
      textTertiary: Color.Gray300,
      backgroundPrimary: Color.White,
      backgroundSecondary: Color.OffWhite,
      borderSecondary: Color.Gray100,
      borderTertiary: Color.LightGray,
      gridLine: "rgba(0,0,0,.06)",
    },
  };
}
