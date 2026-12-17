import { createContext, useContext, useEffect } from 'react';

const ThemeContext = createContext({ dark: true });

/**
 * The site is always dark (pure black). index.html already sets
 * data-theme="dark" before first paint; this keeps it that way.
 */
export function ThemeProvider({ children }) {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', 'dark');
    root.setAttribute('data-bs-theme', 'dark');
  }, []);
  return <ThemeContext.Provider value={{ dark: true }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
