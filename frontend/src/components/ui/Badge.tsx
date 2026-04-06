import React from 'react';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'accent';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  style?: React.CSSProperties;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default: { backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-muted)' },
  success: { backgroundColor: '#dcfce7', color: '#15803d' },
  warning: { backgroundColor: '#fef9c3', color: '#a16207' },
  error: { backgroundColor: '#fee2e2', color: '#dc2626' },
  accent: { backgroundColor: '#ede9fe', color: '#7c3aed' },
};

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', style }) => {
  const badgeStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '3px 10px',
    fontSize: '12px',
    fontWeight: 600,
    borderRadius: '999px',
    fontFamily: 'var(--font-family)',
    letterSpacing: '0.02em',
    ...variantStyles[variant],
    ...style,
  };

  return <span style={badgeStyle}>{children}</span>;
};

export default Badge;
