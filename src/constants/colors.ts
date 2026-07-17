export const Colors = {
  primary: '#7C5CFF',
  secondary: '#00D2FF',
  primaryDark: '#5B3FD9',
  gradient: ['#7C5CFF', '#00D2FF'] as const,

  dark: {
    background: '#0A0A0F',
    surface: '#12121A',
    surfaceElevated: '#1C1C28',
    border: 'rgba(255,255,255,0.08)',
    text: '#FFFFFF',
    textSecondary: 'rgba(255,255,255,0.55)',
    textTertiary: 'rgba(255,255,255,0.3)',
  },

  light: {
    background: '#F8F8FF',
    surface: '#FFFFFF',
    surfaceElevated: '#F0F0FA',
    border: 'rgba(0,0,0,0.08)',
    text: '#0A0A0F',
    textSecondary: 'rgba(10,10,15,0.55)',
    textTertiary: 'rgba(10,10,15,0.3)',
  },
} as const;
