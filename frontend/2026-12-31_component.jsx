// Type      : React Component
// Date      : 2026-12-31
// ───────────────────────────────────────────────────────
import React, { useState } from 'react';
import PropTypes from 'prop-types';

export function StarRating({
  count = 5,
  value = 0,
  defaultValue = 0,
  onChange,
  readOnly = false,
  size = 24,
  activeColor = '#f59e0b',
  inactiveColor = '#d1d5db',
  className = '',
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [hoverValue, setHoverValue] = useState(null);

  const isControlled = value !== undefined;
  const currentRating = isControlled ? value : internalValue;
  const displayRating = hoverValue !== null ? hoverValue : currentRating;

  const handleMouseMove = (index, e) => {
    if (readOnly) return;
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - left) / width;
    const isHalf = percent <= 0.5;
    const newRating = isHalf ? index + 0.5 : index + 1;
    setHoverValue(newRating);
  };

  const handleClick = (index, e) => {
    if (readOnly) return;
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - left) / width;
    const isHalf = percent <= 0.5;
    const newRating = isHalf ? index + 0.5 : index + 1;

    if (!isControlled) {
      setInternalValue(newRating);
    }
    if (onChange) {
      onChange(newRating);
    }
  };

  const handleMouseLeave = () => {
    if (!readOnly) {
      setHoverValue(null);
    }
  };

  const containerStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    cursor: readOnly ? 'default' : 'pointer',
    ...className,
  };

  return (
    <div
      style={containerStyle}
      onMouseLeave={handleMouseLeave}
      role="radiogroup"
      aria-label="Star rating widget"
    >
      {Array.from({ length: count }, (_, index) => {
        const fillPercentage = Math.max(
          0,
          Math.min(1, displayRating - index)
        ) * 100;

        return (
          <div
            key={index}
            style={{
              position: 'relative',
              display: 'inline-block',
              width: `${size}px`,
              height: `${size}px`,
              marginRight: index < count - 1 ? '4px' : '0px',
            }}
            onMouseMove={(e) => handleMouseMove(index, e)}
            onClick={(e) => handleClick(index, e)}
            role="radio"
            aria-checked={displayRating >= index + 1}
            aria-valuenow={displayRating}
            aria-valuemin={0}
            aria-valuemax={count}
            tabIndex={readOnly ? -1 : 0}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                color: inactiveColor,
                fontSize: `${size}px`,
                lineHeight: 1,
              }}
            >
              &#9733;
            </div>
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: `${fillPercentage}%`,
                overflow: 'hidden',
                color: activeColor,
                fontSize: `${size}px`,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              &#9733;
            </div>
          </div>
        );
      })}
    </div>
  );
}

StarRating.propTypes = {
  count: PropTypes.number,
  value: PropTypes.number,
  defaultValue: PropTypes.number,
  onChange: PropTypes.func,
  readOnly: PropTypes.bool,
  size: PropTypes.number,
  activeColor: PropTypes.string,
  inactiveColor: PropTypes.string,
  className: PropTypes.object,
};

export default StarRating;
