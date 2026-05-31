import { Text, type TextProps } from 'react-native';

import { SportmateFonts, useSportmateTheme } from '@/constants/sportmate-theme';

type Variant =
  | 'eyebrow'
  | 'display'
  | 'headline'
  | 'title'
  | 'body'
  | 'bodyStrong'
  | 'caption'
  | 'label'
  | 'metric';

type Tone = 'ink' | 'muted' | 'faint' | 'accent' | 'warm' | 'inverse' | 'urgent' | 'gold' | 'online';

export type AppTextProps = TextProps & {
  tone?: Tone;
  variant?: Variant;
};

export function AppText({
  style,
  tone = 'ink',
  variant = 'body',
  selectable = true,
  ...rest
}: AppTextProps) {
  const theme = useSportmateTheme();

  const colors: Record<Tone, string> = {
    ink: theme.ink,
    muted: theme.muted,
    faint: theme.faint,
    accent: theme.accent,
    warm: theme.warm,
    inverse: '#FFFFFF',
    urgent: theme.urgent,
    gold: theme.gold,
    online: theme.online,
  };

  const variants: Record<Variant, object> = {
    eyebrow: {
      fontFamily: SportmateFonts.body,
      fontSize: 11,
      lineHeight: 16,
      fontWeight: '600' as const,
      letterSpacing: 1.0,
      textTransform: 'uppercase' as const,
    },
    display: {
      fontFamily: SportmateFonts.display,
      fontSize: 42,
      lineHeight: 46,
      fontWeight: '800' as const,
      letterSpacing: -1.5,
    },
    headline: {
      fontFamily: SportmateFonts.title,
      fontSize: 26,
      lineHeight: 30,
      fontWeight: '700' as const,
      letterSpacing: -0.5,
    },
    title: {
      fontFamily: SportmateFonts.title,
      fontSize: 20,
      lineHeight: 24,
      fontWeight: '700' as const,
      letterSpacing: -0.2,
    },
    body: {
      fontFamily: SportmateFonts.body,
      fontSize: 16,
      lineHeight: 24,
      fontWeight: '400' as const,
    },
    bodyStrong: {
      fontFamily: SportmateFonts.body,
      fontSize: 16,
      lineHeight: 24,
      fontWeight: '600' as const,
    },
    caption: {
      fontFamily: SportmateFonts.body,
      fontSize: 13,
      lineHeight: 18,
      fontWeight: '400' as const,
    },
    label: {
      fontFamily: SportmateFonts.body,
      fontSize: 12,
      lineHeight: 16,
      fontWeight: '600' as const,
      letterSpacing: 0.5,
      textTransform: 'uppercase' as const,
    },
    metric: {
      fontFamily: SportmateFonts.display,
      fontSize: 36,
      lineHeight: 40,
      fontWeight: '800' as const,
      fontVariant: ['tabular-nums'] as const,
      letterSpacing: -1.0,
    },
  };

  return (
    <Text
      selectable={selectable}
      style={[{ color: colors[tone] }, variants[variant], style]}
      {...rest}
    />
  );
}
