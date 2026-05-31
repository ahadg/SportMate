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

// Vivid sport-specific colors — inspired by top padel/tennis app design systems
export const SportColors = {
  Padel:  { pill: '#FF3D71', bg: 'rgba(255,61,113,0.15)',  text: '#FF3D71' },
  Pickle: { pill: '#00CFFF', bg: 'rgba(0,207,255,0.15)',   text: '#00CFFF' },
  Tennis: { pill: '#FFB600', bg: 'rgba(255,182,0,0.15)',   text: '#FFB600' },
} as const;

// Rich dark gradients for court / venue cards
export const CourtGradients = [
  { web: 'linear-gradient(140deg, #2D0764 0%, #080A12 100%)', solid: '#2D0764' },
  { web: 'linear-gradient(140deg, #003A6B 0%, #080A12 100%)', solid: '#003A6B' },
  { web: 'linear-gradient(140deg, #1A3D00 0%, #080A12 100%)', solid: '#1A3D00' },
] as const;

// Hero booking card gradient — rich purple-to-midnight (same depth as Playtomic hero)
export const HeroGradient = {
  web: 'linear-gradient(140deg, #2D0A5A 0%, #0A1040 55%, #080A12 100%)',
  solid: '#2D0A5A',
} as const;

// The single "electric court" dark theme used for both light+dark preference
// (app is intentionally always dark — like a premium Dubai sports club at night)
const ElectricCourt = {
  canvas:         '#080A12',   // near-black, slight blue
  surface:        '#0F1220',   // dark navy card surface
  surfaceRaised:  '#161B2D',   // slightly lighter card
  surfaceSunken:  '#060810',   // pressed / input background
  border:         'rgba(255,255,255,0.07)',
  borderStrong:   'rgba(255,255,255,0.14)',
  ink:            '#ECEEFF',   // near-white with blue tint
  muted:          '#7B82A0',
  faint:          '#3A4060',

  // Primary: electric lime — THE 2025 sports-app accent (Playtomic, Courtly, etc.)
  accent:         '#C9FF47',
  accentStrong:   '#A3D400',
  accentSurface:  'rgba(201,255,71,0.10)',
  accentOnDark:   '#080A12',   // text colour to use ON lime backgrounds

  // States
  urgent:         '#FF4060',
  urgentSurface:  'rgba(255,64,96,0.12)',
  warm:           '#FF7A2F',
  warmSurface:    'rgba(255,122,47,0.12)',
  gold:           '#FFB600',
  goldSurface:    'rgba(255,182,0,0.12)',
  online:         '#2EE88B',
  cyan:           '#00CFFF',
  cyanSurface:    'rgba(0,207,255,0.10)',

  tabBar:         'rgba(8,10,18,0.97)',
  shadow:         '0 2px 16px rgba(0,0,0,0.70)',
  shadowStrong:   '0 8px 40px rgba(0,0,0,0.80)',
  glow:           '0 0 24px rgba(201,255,71,0.15)',
} as const;

export const SportmateTheme = {
  light: ElectricCourt,
  dark:  ElectricCourt,
} as const;

export type SportmatePalette = typeof ElectricCourt;

export function useSportmateTheme(): SportmatePalette {
  return ElectricCourt;
}
