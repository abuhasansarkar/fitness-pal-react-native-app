import { Colors } from '../constants/colors';

export const darkTheme = {
  dark: true,
  colors: {
    primary: Colors.primary,
    secondary: Colors.secondary,
    background: Colors.dark.background,
    surface: Colors.dark.surface,
    surfaceElevated: Colors.dark.surfaceElevated,
    border: Colors.dark.border,
    text: Colors.dark.text,
    textSecondary: Colors.dark.textSecondary,
    textTertiary: Colors.dark.textTertiary,
    gradient: Colors.gradient,
  },
};

export type AppTheme = typeof darkTheme;
