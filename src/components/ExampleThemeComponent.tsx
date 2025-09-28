// Example of how to use the theme context in any component

import React from 'react';
import { useTheme, type Theme, type ThemeContextType } from '../contexts/ThemeContext';

export const ExampleThemeComponent: React.FC = () => {
  const { theme, toggleTheme, isDark } = useTheme();

  // You can also destructure with explicit typing if needed
  const themeData: ThemeContextType = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <p>Is dark mode: {isDark ? 'Yes' : 'No'}</p>
      <button onClick={toggleTheme}>
        Switch to {isDark ? 'light' : 'dark'} mode
      </button>
    </div>
  );
};

// You can also create utility functions that use the theme
export const getThemeBasedStyle = (theme: Theme) => {
  return theme === 'dark' 
    ? { backgroundColor: '#121212', color: '#ffffff' }
    : { backgroundColor: '#ffffff', color: '#000000' };
};