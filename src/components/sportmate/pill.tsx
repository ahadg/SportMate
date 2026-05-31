import { View, type ViewStyle } from 'react-native';

import { useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

type PillTone =
  | 'neutral'
  | 'accent'
  | 'warm'
  | 'solid'
  | 'success'
  | 'contrast'
  | 'urgent'
  | 'gold'
  | 'ghost';

export function Pill({
  label,
  tone = 'neutral',
  style,
  prefix,
}: {
  label: string;
  tone?: PillTone;
  style?: ViewStyle;
  prefix?: string;
}) {
  const theme = useSportmateTheme();

  const config = {
    neutral: {
      backgroundColor: theme.canvas,
      borderColor: theme.stroke,
      textTone: 'muted' as const,
    },
    accent: {
      backgroundColor: theme.accentLight,
      borderColor: theme.ring,
      textTone: 'accent' as const,
    },
    warm: {
      backgroundColor: theme.warmLight,
      borderColor: 'transparent',
      textTone: 'warm' as const,
    },
    solid: {
      backgroundColor: theme.accent,
      borderColor: 'transparent',
      textTone: 'inverse' as const,
    },
    success: {
      backgroundColor: theme.online,
      borderColor: 'transparent',
      textTone: 'inverse' as const,
    },
    contrast: {
      backgroundColor: 'rgba(255,255,255,0.12)',
      borderColor: 'rgba(255,255,255,0.10)',
      textTone: 'inverse' as const,
    },
    urgent: {
      backgroundColor: theme.urgentLight,
      borderColor: 'transparent',
      textTone: 'alert' as const,
    },
    gold: {
      backgroundColor: theme.goldLight,
      borderColor: 'transparent',
      textTone: 'gold' as const,
    },
    ghost: {
      backgroundColor: 'transparent',
      borderColor: theme.strokeStrong,
      textTone: 'muted' as const,
    },
  }[tone];

  return (
    <View
      style={[
        {
          alignSelf: 'flex-start',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 4,
          paddingHorizontal: 10,
          paddingVertical: 5,
          borderRadius: 999,
          backgroundColor: config.backgroundColor,
          borderWidth: 1,
          borderColor: config.borderColor,
        },
        style,
      ]}>
      {prefix ? (
        <AppText tone={config.textTone} variant="label" style={{ letterSpacing: 0 }}>
          {prefix}
        </AppText>
      ) : null}
      <AppText tone={config.textTone} variant="label">
        {label}
      </AppText>
    </View>
  );
}
