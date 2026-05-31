import { Pressable, View } from 'react-native';

import { useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

type ButtonTone = 'primary' | 'secondary' | 'urgent' | 'ghost' | 'inverse' | 'dark';

export function ActionButton({
  label,
  tone = 'primary',
  onPress,
  compact = false,
  fullWidth = false,
}: {
  label: string;
  tone?: ButtonTone;
  onPress?: () => void;
  compact?: boolean;
  fullWidth?: boolean;
}) {
  const theme = useSportmateTheme();

  const configs: Record<ButtonTone, { bg: string; border: string; color: string }> = {
    primary: { bg: theme.accent, border: theme.accent, color: '#FFFFFF' },
    secondary: { bg: theme.accentSurface, border: 'transparent', color: theme.accent },
    urgent: { bg: theme.urgent, border: theme.urgent, color: '#FFFFFF' },
    ghost: { bg: 'transparent', border: theme.borderStrong, color: theme.muted },
    inverse: { bg: 'rgba(255,255,255,0.15)', border: 'rgba(255,255,255,0.20)', color: '#FFFFFF' },
    dark: { bg: 'rgba(0,0,0,0.30)', border: 'transparent', color: '#FFFFFF' },
  };

  const c = configs[tone];
  const height = compact ? 34 : 44;
  const px = compact ? 14 : 20;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.78 : 1,
        alignSelf: fullWidth ? 'stretch' : 'flex-start',
      })}>
      <View
        style={{
          height,
          paddingHorizontal: px,
          borderRadius: 10,
          borderCurve: 'continuous',
          backgroundColor: c.bg,
          borderWidth: 1,
          borderColor: c.border,
          alignItems: 'center',
          justifyContent: 'center',
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        }}>
        <AppText
          variant="label"
          style={{
            color: c.color,
            fontSize: compact ? 11 : 12,
            letterSpacing: 0.6,
          }}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}
