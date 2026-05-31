import { Pressable, View } from 'react-native';

import { useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

type ButtonTone = 'primary' | 'secondary' | 'urgent' | 'ghost' | 'inverse';

export function ActionButton({
  label,
  tone = 'primary',
  onPress,
  compact = false,
}: {
  label: string;
  tone?: ButtonTone;
  onPress?: () => void;
  compact?: boolean;
}) {
  const theme = useSportmateTheme();

  const config = {
    primary: {
      bg: theme.accent,
      border: theme.accent,
      textColor: '#FFFFFF',
    },
    secondary: {
      bg: theme.accentLight,
      border: theme.ring,
      textColor: theme.accent,
    },
    urgent: {
      bg: theme.urgent,
      border: theme.urgent,
      textColor: '#FFFFFF',
    },
    ghost: {
      bg: 'transparent',
      border: theme.strokeStrong,
      textColor: theme.ink,
    },
    inverse: {
      bg: 'rgba(255,255,255,0.14)',
      border: 'rgba(255,255,255,0.16)',
      textColor: '#FFFFFF',
    },
  }[tone];

  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.82 : 1 })}>
      <View
        style={{
          alignSelf: 'flex-start',
          paddingHorizontal: compact ? 14 : 18,
          paddingVertical: compact ? 8 : 11,
          borderRadius: 12,
          borderCurve: 'continuous',
          backgroundColor: config.bg,
          borderWidth: 1,
          borderColor: config.border,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <AppText
          variant="label"
          style={{
            color: config.textColor,
            letterSpacing: 0.3,
            textTransform: 'uppercase',
            fontSize: compact ? 11 : 12,
          }}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}
