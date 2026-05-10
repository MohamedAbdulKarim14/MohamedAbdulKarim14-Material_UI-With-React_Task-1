import React, { createContext, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

export const ThemeContext = createContext();

export function ThemeContextProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const theme = createTheme({
    palette: {
      mode: isDarkMode ? 'dark' : 'light',
      primary: { main: '#2374e1' },
      background: {
        default: isDarkMode ? '#181820' : '#fff',
        paper: isDarkMode ? '#1d1d24' : '#f8f9fa',
      },
      text: {
        primary: isDarkMode ? '#fff' : '#000',
        secondary: '#888',
      },
      custom: {
        appBar: isDarkMode ? '#1d1d24' : '#ffffff',
        inputBackground: isDarkMode ? '#2a2a32' : '#f0f0f0',
        scrollbarThumb: '#888',
        scrollbarThumbHover: '#555',
        imageOverlay: 'rgba(0, 0, 0, 0.36)',
        avatarBackground: '#0080c1',
      },
    },
  });

  return (
    <ThemeContext.Provider
      value={{
        isDarkMode,
        toggleTheme: () => setIsDarkMode(!isDarkMode),
      }}
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}
