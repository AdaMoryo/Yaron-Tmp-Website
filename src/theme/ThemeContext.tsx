import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { ThemeAccent, accentColorMap, Color } from "./colors";

interface ThemeContextValue {
  accent: ThemeAccent;
  setAccent: (accent: ThemeAccent) => void;
  hasChosenTheme: boolean;
  setHasChosenTheme: (v: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "ifat-theme-accent";
const CHOSEN_KEY = "ifat-theme-chosen";

function applyThemeToDOM(accent: ThemeAccent) {
  const color = accentColorMap[accent];
  const root = document.documentElement;
  root.style.setProperty("--color-accent", color);
  root.style.setProperty("--color-accent-light", `${color}10`);
  root.style.setProperty("--color-accent-border", `${color}80`);

  // Light theme base colors
  root.style.setProperty("--color-text-primary", Color.Gray700);
  root.style.setProperty("--color-text-secondary", Color.Gray500);
  root.style.setProperty("--color-text-tertiary", Color.Gray300);
  root.style.setProperty("--color-background-primary", Color.White);
  root.style.setProperty("--color-background-secondary", Color.OffWhite);
  root.style.setProperty("--color-border-secondary", Color.Gray100);
  root.style.setProperty("--color-border-tertiary", Color.LightGray);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [accent, setAccentState] = useState<ThemeAccent>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && Object.values(ThemeAccent).includes(stored as ThemeAccent)) {
      return stored as ThemeAccent;
    }
    return ThemeAccent.Orange;
  });

  const [hasChosenTheme, setHasChosenTheme] = useState<boolean>(() => {
    return localStorage.getItem(CHOSEN_KEY) === "true";
  });

  const setAccent = (newAccent: ThemeAccent) => {
    setAccentState(newAccent);
    localStorage.setItem(STORAGE_KEY, newAccent);
  };

  const setHasChosenThemeWrapped = (v: boolean) => {
    setHasChosenTheme(v);
    localStorage.setItem(CHOSEN_KEY, String(v));
  };

  useEffect(() => {
    applyThemeToDOM(accent);
  }, [accent]);

  return (
    <ThemeContext.Provider value={{ accent, setAccent, hasChosenTheme, setHasChosenTheme: setHasChosenThemeWrapped }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
