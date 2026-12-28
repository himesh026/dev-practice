// Type      : React Component
// Date      : 2026-12-28
// ───────────────────────────────────────────────────────
import React, { useState, useEffect } from 'react';

/**
 * @typedef {Object} CountdownTimerProps
 * @property {string | number | Date} targetDate - The target date/time to count down to.
 * @property {() => void} [onExpire] - Optional callback function triggered when the countdown reaches zero.
 */

/**
 * A production-ready React countdown timer component.
 * @param {CountdownTimerProps} props - Component props.
 * @returns {JSX.Element} The rendered countdown timer component.
 */
export function CountdownTimer({ targetDate, onExpire }) {
  const calculateTimeLeft = () => {
    const difference = new Date(targetDate).getTime() - new Date().getTime();
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true };
    }
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isExpired: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    if (timeLeft.isExpired) {
      if (onExpire) onExpire();
      return;
    }
    const timer = setInterval(() => {
      const current = calculateTimeLeft();
      setTimeLeft(current);
      if (current.isExpired && onExpire) {
        onExpire();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate, timeLeft.isExpired, onExpire]);

  const pad = (num) => String(num).padStart(2, '0');

  const containerStyle = { display: 'flex', gap: '12px', fontFamily: 'sans-serif', fontSize: '1.2rem', alignItems: 'center', justifyContent: 'center' };
  const boxStyle = { display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#f0f0f0', padding: '10px 14px', borderRadius: '8px', minWidth: '50px' };
  const numStyle = { fontWeight: 'bold', fontSize: '1.8rem', color: '#333' };
  const labelStyle = { fontSize: '0.75rem', color: '#666', textTransform: 'uppercase', marginTop: '4px' };

  if (timeLeft.isExpired) {
    return <div style={{ ...containerStyle, color: '#ff4d4f', fontWeight: 'bold' }}>Countdown Expired</div>;
  }

  return (
    <div style={containerStyle}>
      <div style={boxStyle}><span style={numStyle}>{pad(timeLeft.days)}</span><span style={labelStyle}>Days</span></div>
      <div style={boxStyle}><span style={numStyle}>{pad(timeLeft.hours)}</span><span style={labelStyle}>Hours</span></div>
      <div style={boxStyle}><span style={numStyle}>{pad(timeLeft.minutes)}</span><span style={labelStyle}>Mins</span></div>
      <div style={boxStyle}><span style={numStyle}>{pad(timeLeft.seconds)}</span><span style={labelStyle}>Secs</span></div>
    </div>
  );
}

export default CountdownTimer;
