import { View, type ViewStyle } from 'react-native';

import { useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

type PillTone = 'default' | 'accent' | 'warm' | 'solid' | 'urgent' | 'gold' | 'inverse' | 'sunken';

export function Pill({
  label,
  tone = 'default',
  style,
}: {
  label: string;
  tone?: PillTone;
  style?: ViewStyle;
}) {
  const theme = useSportmateTheme();

  const configs: Record<PillTone, { bg: string; border: string; color: string }> = {
    default: { bg: theme.surfaceSunken, border: theme.border, color: theme.muted },
    accent: { bg: theme.accentSurface, border: 'transparent', color: theme.accent },
    warm: { bg: theme.warmSurface, border: 'transparent', color: theme.warm },
    solid: { bg: theme.accent, border: 'transparent', color: '#FFFFFF' },
    urgent: { bg: theme.urgentSurface, border: 'transparent', color: theme.urgent },
    gold: { bg: theme.goldSurface, border: 'transparent', color: theme.gold },
    inverse: { bg: 'rgba(255,255,255,0.15)', border: 'rgba(255,255,255,0.20)', color: '#FFFFFF' },
    sunken: { bg: 'rgba(0,0,0,0.12)', border: 'transparent', color: 'rgba(255,255,255,0.70)' },
  };

  const c = configs[tone];

  return (
    <View
      style={[
        {
          alignSelf: 'flex-start',
          paddingHorizontal: 10,
          paddingVertical: 4,
          borderRadius: 999,
          backgroundColor: c.bg,
          borderWidth: 1,
          borderColor: c.border,
        },
        style,
      ]}>
      <AppText variant="label" style={{ color: c.color, fontSize: 11 }}>
        {label}
      </AppText>
    </View>
  );
}
