import { createContext, useContext, useEffect, useState } from "react";
import { banahTheme } from "../themes/banah";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(banahTheme);

  useEffect(() => {
    // Apply CSS variables from active theme
    const root = document.documentElement;
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    document.body.style.fontFamily = theme.fonts.body;
    document.querySelector("html").style.fontFamily = theme.fonts.body;
  }, [theme]);

  const switchTheme = (newTheme) => setTheme(newTheme);

  return (
    <ThemeContext.Provider value={{ theme, switchTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);