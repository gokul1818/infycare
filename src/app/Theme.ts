import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { fontConfig } from './fonts';

export const lightTheme = {
  ...MD3LightTheme,
  roundness: 8,
  fonts: {
    ...MD3LightTheme.fonts,
    ...fontConfig,
  },
  colors: {
    ...MD3LightTheme.colors,
    primary: '#014063',
    onPrimary: '#FFFFFF',
    secondary: '#22C55E',
    onSecondary: '#FFFFFF',
    error: '#EF4444',
    onError: '#FFFFFF',
    background: '#FFFFFF',
    surface: '#F9FAFB',
    surfaceVariant: '#F3F4F6',
    onSurface: '#111827',
    outline: '#D1D5DB',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  roundness: 8,
  fonts: {
    ...MD3DarkTheme.fonts,
    ...fontConfig,
  },
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#6366F1',
    onPrimary: '#FFFFFF',
    secondary: '#22C55E',
    onSecondary: '#FFFFFF',
    error: '#F87171',
    onError: '#000000',
    background: '#0F172A',
    surface: '#1E293B',
    surfaceVariant: '#334155',
    onSurface: '#E5E7EB',
    outline: '#475569',
  },
};
