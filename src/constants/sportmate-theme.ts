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

// Sport accent colors — used only for badges, not structural chrome
export const SportColors = {
  Padel: { pill: '#E11D48', bg: 'rgba(225,29,72,0.10)', text: '#E11D48' },
  Pickle: { pill: '#2563EB', bg: 'rgba(37,99,235,0.10)', text: '#2563EB' },
  Tennis: { pill: '#B45309', bg: 'rgba(180,83,9,0.10)', text: '#B45309' },
} as const;

export const SportmateTheme = {
  light: {
    // Surfaces
    canvas: '#F6F8FA',
    surface: '#FFFFFF',
    surfaceRaised: '#FFFFFF',
    surfaceSunken: '#EDF0F3',
    // Hero gradient (web only, native falls back to heroSolid)
    heroGradient: 'linear-gradient(145deg, #064E3B 0%, #0A1628 100%)',
    heroSolid: '#0A1628',
    // Borders
    border: 'rgba(0,0,0,0.07)',
    borderStrong: 'rgba(0,0,0,0.14)',
    // Text
    ink: '#1C2025',
    muted: '#64748B',
    faint: '#94A3B8',
    // Brand
    accent: '#00A86B',
    accentStrong: '#007A4D',
    accentSurface: '#ECFDF5',
    // States
    urgent: '#EF4444',
    urgentSurface: '#FEF2F2',
    warm: '#F97316',
    warmSurface: '#FFF7ED',
    gold: '#D97706',
    goldSurface: '#FFFBEB',
    online: '#22C55E',
    // Tab bar
    tabBar: 'rgba(255,255,255,0.95)',
    // Shadows
    shadow: '0 1px 3px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.06)',
    shadowStrong: '0 4px 16px rgba(0,0,0,0.10)',
  },
  dark: {
    canvas: '#0D1117',
    surface: '#161B22',
    surfaceRaised: '#21262D',
    surfaceSunken: '#0D1117',
    heroGradient: 'linear-gradient(145deg, #064E3B 0%, #0D1117 100%)',
    heroSolid: '#064E3B',
    border: 'rgba(255,255,255,0.07)',
    borderStrong: 'rgba(255,255,255,0.14)',
    ink: '#E6EDF3',
    muted: '#8B949E',
    faint: '#495568',
    accent: '#00D180',
    accentStrong: '#00FF9C',
    accentSurface: 'rgba(0,209,128,0.12)',
    urgent: '#F85149',
    urgentSurface: 'rgba(248,81,73,0.12)',
    warm: '#F97316',
    warmSurface: 'rgba(249,115,22,0.12)',
    gold: '#FBBF24',
    goldSurface: 'rgba(251,191,36,0.12)',
    online: '#3FB950',
    tabBar: 'rgba(13,17,23,0.96)',
    shadow: '0 2px 8px rgba(0,0,0,0.40)',
    shadowStrong: '0 4px 24px rgba(0,0,0,0.50)',
  },
} as const;

export type SportmatePalette = (typeof SportmateTheme)[keyof typeof SportmateTheme];

export function useSportmateTheme(): SportmatePalette {
  const scheme = useColorScheme();
  return scheme === 'dark' ? SportmateTheme.dark : SportmateTheme.light;
}
