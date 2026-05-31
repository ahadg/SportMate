import { Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export const SportmateSpacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 28,
  xxl: 40,
} as const;

export const FloatingTabBarHeight = 78;
export const SportmateMaxWidth = 1120;

export const SportmateFonts = {
  display: Fonts.rounded,
  title: Fonts.rounded,
  body: Fonts.sans,
  mono: Fonts.mono,
} as const;

export const SportColors = {
  padel: {
    light: '#E11D48',
    dark: '#FB7185',
    bg_light: '#FFF1F2',
    bg_dark: 'rgba(225,29,72,0.14)',
    border_light: '#FECDD3',
    border_dark: 'rgba(251,113,133,0.3)',
  },
  pickle: {
    light: '#0284C7',
    dark: '#38BDF8',
    bg_light: '#F0F9FF',
    bg_dark: 'rgba(2,132,199,0.14)',
    border_light: '#BAE6FD',
    border_dark: 'rgba(56,189,248,0.3)',
  },
  tennis: {
    light: '#B45309',
    dark: '#FCD34D',
    bg_light: '#FFFBEB',
    bg_dark: 'rgba(180,83,9,0.14)',
    border_light: '#FDE68A',
    border_dark: 'rgba(252,211,77,0.3)',
  },
} as const;

export const SportmateTheme = {
  light: {
    canvas: '#F1F5F9',
    canvasRaised: '#FFFFFF',
    panel: '#FFFFFF',
    panelAccent: '#ECFDF5',
    panelWarm: '#FFF7ED',
    panelUrgent: '#FFF1F2',
    panelContrast: '#0F172A',
    stroke: '#E2E8F0',
    strokeStrong: '#CBD5E1',
    ink: '#0F172A',
    inkStrong: '#020617',
    muted: '#64748B',
    accent: '#059669',
    accentStrong: '#047857',
    accentLight: '#D1FAE5',
    urgent: '#E11D48',
    urgentLight: '#FFE4E6',
    warm: '#EA580C',
    warmLight: '#FFEDD5',
    gold: '#D97706',
    goldLight: '#FEF3C7',
    online: '#22C55E',
    ring: 'rgba(5,150,105,0.14)',
    tabBar: 'rgba(255,255,255,0.96)',
    map: '#E0F7EF',
    shadowSoft: '0 1px 3px rgba(15,23,42,0.06), 0 6px 20px rgba(15,23,42,0.06)',
    shadowStrong: '0 4px 24px rgba(15,23,42,0.10)',
    shadowUrgent: '0 4px 20px rgba(225,29,72,0.20)',
  },
  dark: {
    canvas: '#08101E',
    canvasRaised: '#111827',
    panel: '#172033',
    panelAccent: '#022C22',
    panelWarm: '#3C1A07',
    panelUrgent: '#3B0015',
    panelContrast: '#0F172A',
    stroke: '#1E2D45',
    strokeStrong: '#2D4160',
    ink: '#F1F5F9',
    inkStrong: '#FFFFFF',
    muted: '#8BA3C0',
    accent: '#10B981',
    accentStrong: '#34D399',
    accentLight: 'rgba(16,185,129,0.14)',
    urgent: '#F43F5E',
    urgentLight: 'rgba(244,63,94,0.14)',
    warm: '#F97316',
    warmLight: 'rgba(249,115,22,0.14)',
    gold: '#FBBF24',
    goldLight: 'rgba(251,191,36,0.14)',
    online: '#4ADE80',
    ring: 'rgba(16,185,129,0.16)',
    tabBar: 'rgba(8,16,30,0.97)',
    map: '#0A1F34',
    shadowSoft: '0 2px 8px rgba(0,0,0,0.4)',
    shadowStrong: '0 4px 24px rgba(0,0,0,0.5)',
    shadowUrgent: '0 4px 20px rgba(244,63,94,0.28)',
  },
} as const;

export type SportmatePalette = (typeof SportmateTheme)[keyof typeof SportmateTheme];

export function useSportmateTheme(): SportmatePalette {
  const scheme = useColorScheme();
  return scheme === 'dark' ? SportmateTheme.dark : SportmateTheme.light;
}
