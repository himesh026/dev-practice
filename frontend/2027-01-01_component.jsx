// Type      : React Component
// Date      : 2027-01-01
// ───────────────────────────────────────────────────────
import React, { useState, useEffect, useCallback } from 'react';

/**
 * @typedef {Object} CountdownTimerProps
 * @property {string | number | Date} targetDate - The target date/time to count down to.
 * @property {() => void} [onExpire] - Callback function triggered when the countdown reaches zero.
 */

/**
 * A production-ready React countdown timer component.
 * Displays days, hours, minutes, and seconds remaining until the target date.
 */
export function CountdownTimer({ targetDate, onExpire }) {
  const calculateTimeLeft = useCallback(() => {
    const difference = new Date(targetDate).getTime() - new Date().getTime();
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
    }
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      expired: false,
    };
  }, [targetDate]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    if (timeLeft.expired) {
      if (onExpire) onExpire();
      return;
    }

    const timer = setInterval(() => {
      const current = calculateTimeLeft();
      setTimeLeft(current);
      if (current.expired && onExpire) {
        onExpire();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft, timeLeft.expired, onExpire]);

  const styles = {
    container: {
      display: 'flex',
      gap: '12px',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: '16px',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
      width: 'fit-content',
      margin: '0 auto',
    },
    box: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      background: '#ffffff',
      padding: '10px 14px',
      borderRadius: '6px',
      minWidth: '50px',
      border: '1px solid #e9ecef',
    },
    value: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#212529',
    },
    label: {
      fontSize: '11px',
      textTransform: 'uppercase',
      color: '#6c757d',
      marginTop: '4px',
      letterSpacing: '0.5px',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <span style={styles.value}>{String(timeLeft.days).padStart(2, '0')}</span>
        <span style={styles.label}>Days</span>
      </div>
      <div style={styles.box}>
        <span style={styles.value}>{String(timeLeft.hours).padStart(2, '0')}</span>
        <span style={styles.label}>Hours</span>
      </div>
      <div style={styles.box}>
        <span style={styles.value}>{String(timeLeft.minutes).padStart(2, '0')}</span>
        <span style={styles.label}>Mins</span>
      </div>
      <div style={styles.box}>
        <span style={styles.value}>{String(timeLeft.seconds).padStart(2, '0')}</span>
        <span style={styles.label}>Secs</span>
      </div>
    </div>
  );
}

export default CountdownTimer;
