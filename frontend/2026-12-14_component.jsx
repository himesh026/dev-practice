// Type      : React Component
// Date      : 2026-12-14
// ───────────────────────────────────────────────────────
import React, { useState } from 'react';
import PropTypes from 'prop-types';

const defaultStyles = {
  container: { display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between', position: 'relative', fontFamily: 'sans-serif', padding: '20px 0' },
  lineBackground: { position: 'absolute', top: '39px', left: '10%', right: '10%', height: '4px', backgroundColor: '#e0e0e0', zIndex: 1 },
  lineProgress: { position: 'absolute', top: '39px', left: '10%', height: '4px', backgroundColor: '#4f46e5', transition: 'width 0.4s ease-in-out', zIndex: 2 },
  stepWrapper: { display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 3, flex: 1, textAlign: 'center' },
  circle: (isComplete, isCurrent) => ({
    width: '40px', height: '40px', borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    backgroundColor: isComplete || isCurrent ? '#4f46e5' : '#ffffff',
    color: isComplete || isCurrent ? '#ffffff' : '#9ca3af',
    border: `2px solid ${isComplete || isCurrent ? '#4f46e5' : '#e0e0e0'}`,
    fontWeight: 'bold', transition: 'all 0.3s ease'
  }),
  title: (isCurrent) => ({ marginTop: '8px', fontSize: '14px', fontWeight: isCurrent ? 'bold' : 'normal', color: '#1f2937' }),
  description: { fontSize: '12px', color: '#6b7280', marginTop: '4px', maxWidth: '120px' }
};

export function AnimatedStepper({ steps, currentStep }) {
  const progressWidth = steps.length > 1 ? `${((currentStep - 1) / (steps.length - 1)) * 80}%` : '0%';

  return (
    <div style={defaultStyles.container}>
      <div style={defaultStyles.lineBackground} />
      <div style={{ ...defaultStyles.lineProgress, width: progressWidth }} />
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isComplete = stepNumber < currentStep;
        const isCurrent = stepNumber === currentStep;

        return (
          <div key={stepNumber} style={defaultStyles.stepWrapper}>
            <div style={defaultStyles.circle(isComplete, isCurrent)}>
              {isComplete ? '✓' : step.icon || stepNumber}
            </div>
            <div style={defaultStyles.title(isCurrent)}>{step.title}</div>
            {step.description && <div style={defaultStyles.description}>{step.description}</div>}
          </div>
        );
      })}
    </div>
  );
}

AnimatedStepper.propTypes = {
  steps: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string,
      icon: PropTypes.node
    })
  ).isRequired,
  currentStep: PropTypes.number.isRequired
};

export default AnimatedStepper;
