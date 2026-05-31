import { Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export const SportmateSpacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const FloatingTabBarHeight = 72;
export const SportmateMaxWidth = 1120;

export const SportmateFonts = {
  display: Fonts.rounded,
  title: Fonts.rounded,
  body: Fonts.sans,
  mono: Fonts.mono,
} as const;

export const SportColors = {
  Padel: { pill: '#E11D48', bg: 'rgba(225,29,72,0.12)', text: '#E11D48' },
  Pickle: { pill: '#2563EB', bg: 'rgba(37,99,235,0.12)', text: '#2563EB' },
  Tennis: { pill: '#B45309', bg: 'rgba(180,83,9,0.12)', text: '#B45309' },
} as const;

// Photo-placeholder gradients for court / venue cards (web) or solid (native)
export const CourtGradients = [
  { web: 'linear-gradient(135deg, #064E3B 0%, #0A2540 100%)', solid: '#064E3B' },
  { web: 'linear-gradient(135deg, #1E3A5F 0%, #0F2027 100%)', solid: '#1E3A5F' },
  { web: 'linear-gradient(135deg, #3B0764 0%, #1E1B4B 100%)', solid: '#3B0764' },
] as const;

export const SportmateTheme = {
  light: {
    canvas: '#F6F8FA',
    surface: '#FFFFFF',
    surfaceRaised: '#FFFFFF',
    surfaceSunken: '#EDF0F3',
    // Gradient heroes (Platform.select applied in component)
    heroGradient: 'linear-gradient(145deg, #052E16 0%, #0A1628 100%)',
    heroSolid: '#052E16',
    border: 'rgba(0,0,0,0.07)',
    borderStrong: 'rgba(0,0,0,0.14)',
    ink: '#1C2025',
    muted: '#64748B',
    faint: '#94A3B8',
    accent: '#059669',
    accentStrong: '#047857',
    accentSurface: 'rgba(5,150,105,0.10)',
    urgent: '#EF4444',
    urgentSurface: 'rgba(239,68,68,0.09)',
    warm: '#F97316',
    warmSurface: 'rgba(249,115,22,0.09)',
    gold: '#D97706',
    goldSurface: 'rgba(217,119,6,0.09)',
    online: '#22C55E',
    tabBar: 'rgba(255,255,255,0.96)',
    shadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.06)',
    shadowStrong: '0 4px 24px rgba(0,0,0,0.10)',
  },
  dark: {
    canvas: '#0D1117',
    surface: '#161B22',
    surfaceRaised: '#21262D',
    surfaceSunken: '#0D1117',
    heroGradient: 'linear-gradient(145deg, #052E16 0%, #0D1117 100%)',
    heroSolid: '#052E16',
    border: 'rgba(255,255,255,0.07)',
    borderStrong: 'rgba(255,255,255,0.14)',
    ink: '#E6EDF3',
    muted: '#8B949E',
    faint: '#484F58',
    accent: '#3FB950',
    accentStrong: '#56D364',
    accentSurface: 'rgba(63,185,80,0.12)',
    urgent: '#F85149',
    urgentSurface: 'rgba(248,81,73,0.12)',
    warm: '#F97316',
    warmSurface: 'rgba(249,115,22,0.12)',
    gold: '#D29922',
    goldSurface: 'rgba(210,153,34,0.12)',
    online: '#3FB950',
    tabBar: 'rgba(13,17,23,0.97)',
    shadow: '0 2px 8px rgba(0,0,0,0.40)',
    shadowStrong: '0 8px 32px rgba(0,0,0,0.50)',
  },
} as const;

export type SportmatePalette = (typeof SportmateTheme)[keyof typeof SportmateTheme];

export function useSportmateTheme(): SportmatePalette {
  const scheme = useColorScheme();
  return scheme === 'dark' ? SportmateTheme.dark : SportmateTheme.light;
}
