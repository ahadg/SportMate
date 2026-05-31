import { Fonts } from '@/constants/theme';
import { useThemeMode } from '@/context/theme-context';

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

// ─── Sport identity colours ───────────────────────────────────────────────────
// Hot magenta-pink / electric cyan / vivid amber — vivid against deep indigo
export const SportColors = {
  Padel:  { pill: '#FF4D8C', bg: 'rgba(255,77,140,0.16)',  text: '#FF4D8C' },
  Pickle: { pill: '#00E5FF', bg: 'rgba(0,229,255,0.15)',   text: '#00E5FF' },
  Tennis: { pill: '#FFB800', bg: 'rgba(255,184,0,0.15)',   text: '#FFB800' },
} as const;

// ─── Court card gradients (vivid, each distinct) ──────────────────────────────
export const CourtGradients = [
  { web: 'linear-gradient(140deg, #6D28D9 0%, #312E81 65%, #0C0A1E 100%)', solid: '#6D28D9' }, // violet
  { web: 'linear-gradient(140deg, #1D4ED8 0%, #1E3A5F 65%, #0C0A1E 100%)', solid: '#1D4ED8' }, // sapphire
  { web: 'linear-gradient(140deg, #065F46 0%, #064E3B 65%, #0C0A1E 100%)', solid: '#065F46' }, // emerald
] as const;

// ─── Hero booking card gradient — aurora purple→blue ─────────────────────────
export const HeroGradient = {
  web:   'linear-gradient(135deg, #5B21B6 0%, #1D4ED8 50%, #0C0A1E 100%)',
  solid: '#3B0F7C',
} as const;

// ─── Quick-action tile gradients ─────────────────────────────────────────────
export const ActionTileGradients = {
  court:  { web: 'linear-gradient(135deg, #FF4D8C 0%, #CC1F5C 100%)', solid: '#FF4D8C', text: '#FFFFFF' },
  match:  { web: 'linear-gradient(135deg, #00E5FF 0%, #007ACC 100%)', solid: '#00CFFF', text: '#0C0A1E' },
  coach:  { web: 'linear-gradient(135deg, #C8FF57 0%, #86CC14 100%)', solid: '#C8FF57', text: '#0C0A1E' },
  gear:   { web: 'linear-gradient(135deg, #FFBB00 0%, #FF7A2F 100%)', solid: '#FFBB00', text: '#0C0A1E' },
} as const;

// ─── "Dubai Day Court" — light theme ─────────────────────────────────────────
// iOS-standard gray canvas so pure-white cards visually pop.
// Neutral zinc grays for text — no purple tint bleeding into UI copy.
// Multi-layer shadows instead of borders for genuine depth.
const DayCourt = {
  canvas:        '#F2F2F7',   // iOS system grouped background
  surface:       '#FFFFFF',   // pure white cards — pops against canvas
  surfaceRaised: '#E9E9EF',   // second-level surface (filter chips, inputs)
  surfaceSunken: '#DDDDE3',   // inset / pressed

  border:        'rgba(0,0,0,0.07)',   // neutral — no purple bleed
  borderStrong:  'rgba(0,0,0,0.14)',

  ink:    '#09090B',   // zinc-950 — true near-black
  muted:  '#52525B',   // zinc-600
  faint:  '#A1A1AA',   // zinc-400

  accent:        '#7C3AED',   // violet-600 — bright on white
  accentStrong:  '#6D28D9',
  accentSurface: 'rgba(124,58,237,0.09)',
  accentOnDark:  '#FFFFFF',

  urgent:        '#DC2626',   // red-600
  urgentSurface: 'rgba(220,38,38,0.09)',
  warm:          '#EA580C',   // orange-600
  warmSurface:   'rgba(234,88,12,0.09)',
  gold:          '#B45309',   // amber-700 — rich on white
  goldSurface:   'rgba(180,83,9,0.09)',
  online:        '#16A34A',   // green-600
  cyan:          '#0284C7',   // sky-600
  cyanSurface:   'rgba(2,132,199,0.09)',

  tabBar: 'rgba(255,255,255,0.96)',

  shadow:       '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.08)',
  shadowStrong: '0 4px 8px rgba(0,0,0,0.06), 0 12px 40px rgba(0,0,0,0.14)',
  glow:         '0 0 24px rgba(124,58,237,0.20)',
  glowStrong:   '0 0 40px rgba(124,58,237,0.30)',
} as const;

// ─── "Dubai Night Court" — dark theme ────────────────────────────────────────
// Deep midnight indigo replaces near-black. Has warmth, depth, and soul.
// Inspired by: Linear, Arc Browser, premium Dubai venue interiors, Hinge.
const MidnightCourt = {
  canvas:        '#0C0A1E',   // deep indigo — NOT black; has purple warmth
  surface:       '#13112B',   // card surface — clearly visible above canvas
  surfaceRaised: '#1D1A3F',   // elevated cards — strong layering
  surfaceSunken: '#09071A',   // inputs / pressed states

  border:        'rgba(139,90,255,0.12)',   // subtle purple-tinted border
  borderStrong:  'rgba(139,90,255,0.24)',

  ink:    '#F0EDFF',   // near-white with faint lavender tint — never harsh
  muted:  '#8878C0',   // desaturated purple-gray
  faint:  '#3E3670',   // very muted for placeholders

  // ── Primary accent: electric lime — glows beautifully on indigo ───────────
  accent:        '#C8FF57',
  accentStrong:  '#A8E000',
  accentSurface: 'rgba(200,255,87,0.12)',
  accentOnDark:  '#0C0A1E',   // text colour on lime backgrounds

  // ── Status colours ────────────────────────────────────────────────────────
  urgent:        '#FF4060',
  urgentSurface: 'rgba(255,64,96,0.14)',
  warm:          '#FF7A2F',
  warmSurface:   'rgba(255,122,47,0.14)',
  gold:          '#FFBB00',
  goldSurface:   'rgba(255,187,0,0.14)',
  online:        '#39FF85',   // vivid neon green
  cyan:          '#00E5FF',
  cyanSurface:   'rgba(0,229,255,0.12)',

  // ── Tab bar ───────────────────────────────────────────────────────────────
  tabBar: 'rgba(12,10,30,0.95)',

  // ── Shadows + glows ───────────────────────────────────────────────────────
  shadow:       '0 2px 16px rgba(0,0,0,0.55)',
  shadowStrong: '0 8px 48px rgba(0,0,0,0.70)',
  glow:         '0 0 32px rgba(200,255,87,0.18)',
  glowStrong:   '0 0 48px rgba(200,255,87,0.28)',
} as const;

export const SportmateTheme = {
  day:   DayCourt,
  night: MidnightCourt,
} as const;

export type SportmatePalette = (typeof SportmateTheme)[keyof typeof SportmateTheme];

export function useSportmateTheme(): SportmatePalette {
  const { mode } = useThemeMode();
  return mode === 'night' ? MidnightCourt : DayCourt;
}
