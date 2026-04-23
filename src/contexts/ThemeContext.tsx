import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Define ThemeContextValue interface with theme state and toggleTheme function
export interface ThemeContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

// Create ThemeContext
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// Custom hook to use ThemeContext
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // Load theme from localStorage on mount, default to 'dark' (premium glassmorphism design)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const savedTheme = localStorage.getItem('theme');
      // Default to dark mode for premium glassmorphism aesthetic
      return (savedTheme === 'light' || savedTheme === 'dark') ? savedTheme : 'dark';
    } catch (error) {
      console.error('Failed to load theme from localStorage:', error);
      return 'dark';
    }
  });

  // Apply theme class to document root and persist to localStorage
  useEffect(() => {
    try {
      // Apply theme class to document root
      document.documentElement.className = theme;
      
      // Persist theme changes to localStorage
      localStorage.setItem('theme', theme);
    } catch (error) {
      console.error('Failed to persist theme to localStorage:', error);
    }
  }, [theme]);

  // Toggle theme function
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const value: ThemeContextValue = {
    theme,
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
