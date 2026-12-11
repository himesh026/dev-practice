// Type      : React Component
// Date      : 2026-12-11
// ───────────────────────────────────────────────────────
import React, { useState, useEffect, createContext, useContext, useCallback } from 'react';

const ToastContext = createContext(null);

const TOAST_STYLES = {
  container: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    zIndex: 9999,
    maxWidth: '400px',
    width: '100%',
    pointerEvents: 'none',
  },
  toast: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 20px',
    borderRadius: '8px',
    color: '#ffffff',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '14px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    pointerEvents: 'auto',
    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
  },
  success: { backgroundColor: '#10B981' },
  error: { backgroundColor: '#EF4444' },
  warning: { backgroundColor: '#F59E0B' },
  info: { backgroundColor: '#3B82F6' },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    color: '#ffffff',
    cursor: 'pointer',
    fontSize: '16px',
    marginLeft: '12px',
    padding: '0',
    opacity: 0.8,
  }
};

/**
 * @typedef {'success' | 'error' | 'warning' | 'info'} ToastType
 * @typedef {Object} Toast
 * @property {string} id
 * @property {string} message
 * @property {ToastType} type
 */

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback((message, type = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 3000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div style={TOAST_STYLES.container}>
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              ...TOAST_STYLES.toast,
              ...TOAST_STYLES[toast.type],
            }}
          >
            <span>{toast.message}</span>
            <button
              style={TOAST_STYLES.closeBtn}
              onClick={() => removeToast(toast.id)}
              aria-label="Close"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export default ToastProvider;
