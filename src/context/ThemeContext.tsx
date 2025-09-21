"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Inisialisasi tema dengan fungsi untuk menghindari flash saat refresh
  const [theme, setTheme] = useState<Theme>(() => {
    // Kode ini berjalan saat komponen dimount pertama kali
    if (typeof window !== 'undefined') {
      // Check if theme preference exists in localStorage
      const savedTheme = localStorage.getItem('theme') as Theme | null;
      
      // Check system preference if no saved preference
      if (!savedTheme) {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        return systemPrefersDark ? 'dark' : 'light';
      }
      
      return savedTheme;
    }
    
    return 'light'; // Default fallback
  });

  // Efek untuk menerapkan tema saat komponen dimount
  useEffect(() => {
    // Terapkan tema dari localStorage saat halaman dimuat
    if (typeof window !== 'undefined') {
      // Update document class for Tailwind dark mode
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, []); // Empty dependency array ensures this runs once on mount

  useEffect(() => {
    // Update localStorage when theme changes
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', theme);
      
      // Update document class for Tailwind dark mode
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}