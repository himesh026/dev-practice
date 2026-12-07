// Type      : React Component
// Date      : 2026-12-07
// ───────────────────────────────────────────────────────
import React, { useState, useEffect, useCallback } from 'react';

const themes = {
  light: {
    '--bg-color': '#ffffff',
    '--text-color': '#1a1a1a',
    '--btn-bg': '#f0f0f0',
    '--btn-border': '#ccc',
  },
  dark: {
    '--bg-color': '#1a1a1a',
    '--text-color': '#ffffff',
    '--btn-bg': '#2a2a2a',
    '--btn-border': '#444',
  },
};

export const useTheme = () => {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('app-theme');
    if (saved && (saved === 'light' || saved === 'dark')) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    const currentThemeVars = themes[theme];
    Object.entries(currentThemeVars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return { theme, toggleTheme };
};

/**
 * Theme Toggle Button Component
 * @returns {JSX.Element}
 */
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  const buttonStyle = {
    backgroundColor: 'var(--btn-bg)',
    color: 'var(--text-color)',
    border: '1px solid var(--btn-border)',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    outline: 'none',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  };

  const containerStyle = {
    backgroundColor: 'var(--bg-color)',
    color: 'var(--text-color)',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.3s ease, color 0.3s ease',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  };

  return (
    <div style={containerStyle}>
      <div style={{ marginBottom: '20px', fontSize: '1.2rem' }}>
        Current theme: <strong>{theme}</strong>
      </div>
      <button 
        onClick={toggleTheme} 
        style={buttonStyle}
        aria-label="Toggle theme"
      >
        {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
      </button>
    </div>
  );
};

export { ThemeToggle };
export default ThemeToggle;
