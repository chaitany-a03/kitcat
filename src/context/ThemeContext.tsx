import React, { createContext, useContext, useState, useEffect } from 'react';

export type Mood = 'midnight' | 'rose' | 'sunset';

interface ThemeContextType {
  theme: 'dark';
  mood: Mood;
  setMood: (mood: Mood) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mood, setMood] = useState<Mood>('midnight');

  useEffect(() => {
    // Permanently enforce dark mode on root element
    window.document.documentElement.classList.add('dark');
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: 'dark', mood, setMood }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
