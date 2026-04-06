import React from 'react';

interface CardProps {
  children: React.ReactNode;
  padding?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
  onClick?: () => void;
}

const paddingMap = {
  sm: '12px',
  md: '20px',
  lg: '28px',
};

export const Card: React.FC<CardProps> = ({ children, padding = 'md', style, onClick }) => {
  const cardStyle: React.CSSProperties = {
    backgroundColor: 'var(--color-surface)',
    borderRadius: 'var(--border-radius)',
    border: '1px solid var(--color-border)',
    padding: paddingMap[padding],
    transition: 'box-shadow 0.2s ease',
    cursor: onClick ? 'pointer' : 'default',
    ...style,
  };

  return (
    <div style={cardStyle} onClick={onClick}>
      {children}
    </div>
  );
};

export default Card;
