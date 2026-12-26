// Type      : React Component
// Date      : 2026-12-26
// ───────────────────────────────────────────────────────
import React, { useState } from 'react';
import PropTypes from 'prop-types';

export function MultiStepForm({ onSubmit }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '', bio: '' });
  const [error, setError] = useState('');
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleNext = () => {
    if (step === 1 && !formData.name.trim()) {
      setError('Name is required');
      return;
    }
    if (step === 2 && !formData.email.includes('@')) {
      setError('Valid email is required');
      return;
    }
    setError('');
    setStep((prev) => prev + 1);
  };
  const handlePrev = () => {
    setError('');
    setStep((prev) => prev - 1);
  };
  const handleSubmit = () => {
    onSubmit(formData);
  };
  const containerStyle = { fontFamily: 'sans-serif', maxWidth: '400px', margin: '40px auto', padding: '24px', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' };
  const stepIndicatorStyle = { display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '14px', fontWeight: 'bold', color: '#555' };
  const inputStyle = { width: '100%', padding: '8px', marginTop: '8px', marginBottom: '16px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' };
  const buttonContainer = { display: 'flex', justifyContent: 'space-between', marginTop: '16px' };
  const btnStyle = { padding: '8px 16px', backgroundColor: '#007BFF', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' };
  const errorStyle = { color: 'red', fontSize: '12px', marginBottom: '8px' };
  return (
    <div style={containerStyle}>
      <div style={stepIndicatorStyle}>
        <span>Step {step} of 3</span>
        <span>{step === 1 ? 'Personal' : step === 2 ? 'Contact' : 'Summary'}</span>
      </div>
      {error && <div style={errorStyle}>{error}</div>}
      {step === 1 && (
        <div>
          <h3>Personal Info</h3>
          <label>Name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} style={inputStyle} />
        </div>
      )}
      {step === 2 && (
        <div>
          <h3>Contact Info</h3>
          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} style={inputStyle} />
        </div>
      )}
      {step === 3 && (
        <div>
          <h3>Review Summary</h3>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
        </div>
      )}
      <div style={buttonContainer}>
        {step > 1 && <button onClick={handlePrev} style={{ ...btnStyle, backgroundColor: '#6c757d' }}>Back</button>}
        {step < 3 ? (
          <button onClick={handleNext} style={btnStyle}>Next</button>
        ) : (
          <button onClick={handleSubmit} style={{ ...btnStyle, backgroundColor: '#28a745' }}>Submit</button>
        )}
      </div>
    </div>
  );
}

MultiStepForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default MultiStepForm;
