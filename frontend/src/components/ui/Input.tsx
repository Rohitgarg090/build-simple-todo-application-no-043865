import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export const Input: React.FC<InputProps> = ({ label, error, fullWidth = true, style, ...props }) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    width: fullWidth ? '100%' : 'auto',
  };

  const labelStyle: React.CSSProperties = {
    fontSize: '13px',
    fontWeight: 600,
    color: 'var(--color-text-muted)',
    fontFamily: 'var(--font-family)',
  };

  const inputStyle: React.CSSProperties = {
    padding: '10px 14px',
    fontSize: '15px',
    fontFamily: 'var(--font-family)',
    backgroundColor: 'var(--color-surface)',
    border: `1.5px solid ${error ? 'var(--color-error)' : 'var(--color-border)'}`,
    borderRadius: 'var(--border-radius)',
    color: 'var(--color-text)',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    width: '100%',
    ...style,
  };

  const errorStyle: React.CSSProperties = {
    fontSize: '12px',
    color: 'var(--color-error)',
    fontFamily: 'var(--font-family)',
  };

  return (
    <div style={containerStyle}>
      {label && <label style={labelStyle}>{label}</label>}
      <input style={inputStyle} {...props} />
      {error && <span style={errorStyle}>{error}</span>}
    </div>
  );
};

export default Input;
