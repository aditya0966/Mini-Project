"use client";

/**
 * ThemeProvider Component
 * Handles dark mode toggle using React context
 * Persists user preference in localStorage
 */

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

// Define the shape of our theme context
type ThemeContextType = {
  isDark: boolean;
  toggleTheme: () => void;
};

// Create context with default values
const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => {},
});

// Custom hook to use theme context
export const useTheme = () => useContext(ThemeContext);

// ThemeProvider component that wraps the app
export default function ThemeProvider({ children }: { children: ReactNode }) {
  // State to track dark mode
  const [isDark, setIsDark] = useState(false);
  // State to prevent hydration mismatch
  const [mounted, setMounted] = useState(false);

  // On mount, check localStorage for saved theme preference
  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Toggle between dark and light mode
  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    
    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Prevent flash of wrong theme
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
