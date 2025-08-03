import React, { createContext, useContext, useEffect, useState } from 'react';

// Define allowed theme types
type Theme = 'theme1' | 'theme2' | 'theme3';

// Define the shape of our context
const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (theme: Theme) => void;
}>({
  theme: 'theme1',
  setTheme: () => {}, // default dummy function
});

// This is the provider component you wrap around App
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    // Load persisted theme or fallback to 'theme1'
    return (localStorage.getItem('theme') as Theme) || 'theme1';
  });

  // Save to localStorage whenever theme changes
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to access theme context
export const useTheme = () => useContext(ThemeContext);
