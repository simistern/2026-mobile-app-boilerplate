import { MD3DarkTheme, MD3LightTheme, adaptNavigationTheme } from 'react-native-paper';
import { DarkTheme as NavigationDarkTheme, DefaultTheme as NavigationDefaultTheme } from '@react-navigation/native';

const customColors = {
  primary: '#6366F1',
  primaryContainer: '#E0E7FF',
  secondary: '#8B5CF6',
  secondaryContainer: '#EDE9FE',
  tertiary: '#EC4899',
  tertiaryContainer: '#FCE7F3',
  surface: '#FFFFFF',
  surfaceVariant: '#F1F5F9',
  background: '#F8FAFC',
  error: '#EF4444',
  errorContainer: '#FEE2E2',
  onPrimary: '#FFFFFF',
  onPrimaryContainer: '#312E81',
  onSecondary: '#FFFFFF',
  onSecondaryContainer: '#4C1D95',
  onTertiary: '#FFFFFF',
  onTertiaryContainer: '#831843',
  onSurface: '#0F172A',
  onSurfaceVariant: '#475569',
  onBackground: '#0F172A',
  onError: '#FFFFFF',
  onErrorContainer: '#7F1D1D',
  outline: '#CBD5E1',
  outlineVariant: '#E2E8F0',
  inverseSurface: '#1E293B',
  inverseOnSurface: '#F1F5F9',
  inversePrimary: '#A5B4FC',
  elevation: {
    level0: 'transparent',
    level1: '#F8FAFC',
    level2: '#F1F5F9',
    level3: '#E2E8F0',
    level4: '#CBD5E1',
    level5: '#94A3B8',
  },
};

const customDarkColors = {
  primary: '#A5B4FC',
  primaryContainer: '#3730A3',
  secondary: '#C4B5FD',
  secondaryContainer: '#5B21B6',
  tertiary: '#F9A8D4',
  tertiaryContainer: '#9D174D',
  surface: '#1E293B',
  surfaceVariant: '#334155',
  background: '#0F172A',
  error: '#FCA5A5',
  errorContainer: '#7F1D1D',
  onPrimary: '#1E1B4B',
  onPrimaryContainer: '#E0E7FF',
  onSecondary: '#2E1065',
  onSecondaryContainer: '#EDE9FE',
  onTertiary: '#500724',
  onTertiaryContainer: '#FCE7F3',
  onSurface: '#F1F5F9',
  onSurfaceVariant: '#CBD5E1',
  onBackground: '#F1F5F9',
  onError: '#450A0A',
  onErrorContainer: '#FEE2E2',
  outline: '#475569',
  outlineVariant: '#334155',
  inverseSurface: '#F1F5F9',
  inverseOnSurface: '#1E293B',
  inversePrimary: '#6366F1',
  elevation: {
    level0: 'transparent',
    level1: '#1E293B',
    level2: '#334155',
    level3: '#475569',
    level4: '#64748B',
    level5: '#94A3B8',
  },
};

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    ...customColors,
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    ...customDarkColors,
  },
};

const { LightTheme, DarkTheme } = adaptNavigationTheme({
  reactNavigationLight: NavigationDefaultTheme,
  reactNavigationDark: NavigationDarkTheme,
});

export const combinedLightTheme = {
  ...LightTheme,
  ...lightTheme,
  colors: {
    ...LightTheme.colors,
    ...lightTheme.colors,
  },
};

export const combinedDarkTheme = {
  ...DarkTheme,
  ...darkTheme,
  colors: {
    ...DarkTheme.colors,
    ...darkTheme.colors,
  },
};

export type AppTheme = typeof lightTheme;

