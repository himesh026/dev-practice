// Type      : React Component
// Date      : 2026-12-02
// ───────────────────────────────────────────────────────
import React, { useState } from 'react';
import PropTypes from 'prop-types';

const Stepper = ({ steps, currentStep, onStepClick }) => {
  const progressPercentage = ((currentStep - 1) / (steps.length - 1)) * 100;

  const styles = {
    container: {
      width: '100%',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: '24px',
      boxSizing: 'border-box',
    },
    wrapper: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      position: 'relative',
      alignItems: 'flex-start',
    },
    rail: {
      position: 'absolute',
      top: '20px',
      left: '40px',
      right: '40px',
      height: '4px',
      backgroundColor: '#e5e7eb',
      zIndex: 1,
    },
    bar: {
      position: 'absolute',
      top: '20px',
      left: '40px',
      height: '4px',
      backgroundColor: '#3b82f6',
      transition: 'width 0.4s ease-in-out',
      zIndex: 2,
      width: `calc(${progressPercentage}% - 80px * ${(currentStep - 1) / (steps.length - 1)})`,
    },
    step: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative',
      zIndex: 3,
      cursor: onStepClick ? 'pointer' : 'default',
      flex: 1,
    },
    circle: (isActive, isCompleted) => ({
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '600',
      fontSize: '14px',
      backgroundColor: isCompleted || isActive ? '#3b82f6' : '#ffffff',
      color: isCompleted || isActive ? '#ffffff',
      border: `2px solid ${isCompleted || isActive ? '#3b82f6' : '#e5e7eb'}`,
      boxShadow: isActive ? '0 0 0 4px rgba(59, 130, 246, 0.15)' : 'none',
      transition: 'all 0.3s ease',
    }),
    content: {
      textAlign: 'center',
      marginTop: '12px',
      maxWidth: '120px',
    },
    title: (isActive, isCompleted) => ({
      fontSize: '14px',
      fontWeight: isActive || isCompleted ? '600' : '400',
      color: isActive ? '#1f2937' : isCompleted ? '#4b5563' : '#9ca3af',
      margin: '0 0 4px 0',
    }),
    description: {
      fontSize: '12px',
      color: '#6b7280',
      margin: 0,
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <div style={styles.rail} />
        <div style={styles.bar} />
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;

          return (
            <div
              key={stepNumber}
              style={styles.step}
              onClick={() => onStepClick && onStepClick(stepNumber)}
            >
              <div style={styles.circle(isActive, isCompleted)}>
                {isCompleted ? '✓' : step.icon || stepNumber}
              </div>
              <div style={styles.content}>
                <h4 style={styles.title(isActive, isCompleted)}>{step.title}</h4>
                {step.description && (
                  <p style={styles.description}>{step.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

Stepper.propTypes = {
  steps: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
      icon: PropTypes.node,
    })
  ).isRequired,
  currentStep: PropTypes.number.isRequired,
  onStepClick: PropTypes.func,
};

export { Stepper };
export default Stepper;
