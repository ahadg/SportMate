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

type Tone = 'ink' | 'muted' | 'accent' | 'warm' | 'inverse' | 'success' | 'alert' | 'gold';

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

  const colors = {
    ink: theme.ink,
    muted: theme.muted,
    accent: theme.accent,
    warm: theme.warm,
    inverse: '#FFFFFF',
    success: theme.online,
    alert: theme.urgent,
    gold: theme.gold,
  } as const;

  const variants = {
    eyebrow: {
      fontFamily: SportmateFonts.body,
      fontSize: 11,
      lineHeight: 14,
      fontWeight: '700' as const,
      letterSpacing: 1.2,
      textTransform: 'uppercase' as const,
    },
    display: {
      fontFamily: SportmateFonts.display,
      fontSize: 36,
      lineHeight: 40,
      fontWeight: '800' as const,
      letterSpacing: -1.2,
    },
    headline: {
      fontFamily: SportmateFonts.title,
      fontSize: 22,
      lineHeight: 26,
      fontWeight: '800' as const,
      letterSpacing: -0.5,
    },
    title: {
      fontFamily: SportmateFonts.title,
      fontSize: 17,
      lineHeight: 22,
      fontWeight: '700' as const,
      letterSpacing: -0.2,
    },
    body: {
      fontFamily: SportmateFonts.body,
      fontSize: 15,
      lineHeight: 22,
      fontWeight: '500' as const,
    },
    bodyStrong: {
      fontFamily: SportmateFonts.body,
      fontSize: 15,
      lineHeight: 22,
      fontWeight: '700' as const,
    },
    caption: {
      fontFamily: SportmateFonts.body,
      fontSize: 13,
      lineHeight: 18,
      fontWeight: '500' as const,
    },
    label: {
      fontFamily: SportmateFonts.body,
      fontSize: 11,
      lineHeight: 14,
      fontWeight: '700' as const,
      letterSpacing: 0.4,
      textTransform: 'uppercase' as const,
    },
    metric: {
      fontFamily: SportmateFonts.title,
      fontSize: 28,
      lineHeight: 32,
      fontWeight: '800' as const,
      fontVariant: ['tabular-nums'] as const,
      letterSpacing: -0.8,
    },
  } satisfies Record<Variant, object>;

  return (
    <Text
      selectable={selectable}
      style={[{ color: colors[tone] }, variants[variant], style]}
      {...rest}
    />
  );
}
