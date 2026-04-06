export const tokens = {
  primary: '#6366f1',
  primaryFg: '#ffffff',
  background: '#f8f9fb',
  surface: '#ffffff',
  surfaceAlt: '#f1f3f8',
  text: '#1a1d2e',
  textMuted: '#6b7194',
  accent: '#a78bfa',
  error: '#ef4444',
  success: '#22c55e',
  warning: '#f59e0b',
  border: '#e2e5f1',
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSizeBase: '16px',
  borderRadius: '12px',
  borderRadiusSm: '8px',
  borderRadiusLg: '20px',
} as const;

export type DesignTokens = typeof tokens;
export default tokens;
