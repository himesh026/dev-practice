// Type      : React Component
// Date      : 2026-12-03
// ───────────────────────────────────────────────────────
import React, { useState, useEffect, useCallback } from 'react';

const themes = {
  light: {
    '--bg-primary': '#ffffff',
    '--text-primary': '#1a1a1a',
    '--btn-bg': '#f0f0f0',
    '--btn-hover': '#e0e0e0',
  },
  dark: {
    '--bg-primary': '#1a1a1a',
    '--text-primary': '#ffffff',
    '--btn-bg': '#2d2d2d',
    '--btn-hover': '#3d3d3d',
  },
};

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('app-theme');
      if (saved && (saved === 'light' || saved === 'dark')) {
        return saved;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('app-theme', theme);
    } catch (e) {
      console.error('Failed to save theme to localStorage', e);
    }
    const root = document.documentElement;
    const currentTheme = themes[theme];
    Object.entries(currentTheme).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });
    root.style.colorScheme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return { theme, toggleTheme };
}

/**
 * @typedef {Object} ThemeToggleProps
 * @property {string} [className]
 * @property {React.CSSProperties} [style]
 */

/**
 * @param {ThemeToggleProps} props
 */
export function ThemeToggle({ className, style }) {
  const { theme, toggleTheme } = useTheme();

  const containerStyle = {
    backgroundColor: 'var(--btn-bg)',
    color: 'var(--text-primary)',
    border: '1px solid currentColor',
    borderRadius: '8px',
    padding: '8px 16px',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItem: 'center',
    gap: '8px',
    fontFamily: 'inherit',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'background-color 0.3s ease, color 0.3s ease, transform 0.1s ease',
    ...style,
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={className}
      style={containerStyle}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    >
      <span>{theme === 'light' ? '🌙' : '☀️'}</span>
      <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
    </button>
  );
}

export default ThemeToggle;
