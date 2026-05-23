import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { ThemeProvider, ThemePicker, useThemeContext } from "./theme";

function AppContent() {
  const { hasChosenTheme } = useThemeContext();

  return (
    <>
      {!hasChosenTheme && <ThemePicker />}
      <RouterProvider router={router} />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
