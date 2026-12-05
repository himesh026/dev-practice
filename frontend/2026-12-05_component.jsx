// Type      : React Component
// Date      : 2026-12-05
// ───────────────────────────────────────────────────────
import React, { useState, useEffect, useCallback } from 'react';

const THEME_STORAGE_KEY = 'app-theme-preference';

export const useTheme = () => {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg-color', theme === 'dark' ? '#121212' : '#ffffff');
    root.style.setProperty('--text-color', theme === 'dark' ? '#ffffff' : '#121212');
    root.style.setProperty('--transition-duration', '0.3s');
    root.style.colorScheme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  return { theme, toggleTheme };
};

/**
 * @typedef {Object} ThemeToggleProps
 * @property {string} [className]
 * @property {Object} [style]
 */

/**
 * Theme toggle button component
 * @param {ThemeToggleProps} props
 */
export const ThemeToggle = ({ className = '', style = {} }) => {
  const { theme, toggleTheme } = useTheme();

  const buttonStyles = {
    background: 'var(--bg-color)',
    color: 'var(--text-color)',
    border: '1px solid var(--text-color)',
    borderRadius: '8px',
    padding: '8px 16px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'background var(--transition-duration), color var(--transition-duration), border-color var(--transition-duration)',
    display: 'inline-flex',
    alignItem: 'center',
    gap: '8px',
    ...style,
  };

  return (
    <button
      onClick={toggleTheme}
      className={className}
      style={buttonStyles}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      type="button"
    >
      <span>{theme === 'light' ? '🌙' : '☀️'}</span>
      <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
    </button>
  );
};

export default ThemeToggle;
