import { View } from 'react-native';

import { useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

type AvatarTone = 'accent' | 'warm' | 'neutral' | 'urgent' | 'contrast';

export function AvatarBadge({
  initials,
  size = 48,
  tone = 'accent',
  showOnline = false,
}: {
  initials: string;
  size?: number;
  tone?: AvatarTone;
  showOnline?: boolean;
}) {
  const theme = useSportmateTheme();

  const toneMap = {
    accent: { bg: theme.accentLight, border: theme.accent, text: 'accent' as const },
    warm: { bg: theme.warmLight, border: theme.warm, text: 'warm' as const },
    neutral: { bg: theme.canvas, border: theme.strokeStrong, text: 'muted' as const },
    urgent: { bg: theme.urgentLight, border: theme.urgent, text: 'alert' as const },
    contrast: { bg: theme.panelContrast, border: 'rgba(255,255,255,0.12)', text: 'inverse' as const },
  }[tone];

  const dotSize = size * 0.28;

  return (
    <View style={{ width: size, height: size }}>
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: toneMap.bg,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1.5,
          borderColor: toneMap.border,
        }}>
        <AppText
          variant="label"
          tone={toneMap.text}
          style={{ fontSize: size * 0.3, lineHeight: size * 0.36 }}>
          {initials}
        </AppText>
      </View>

      {showOnline && (
        <View
          style={{
            position: 'absolute',
            bottom: 1,
            right: 1,
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: theme.online,
            borderWidth: 2,
            borderColor: theme.canvasRaised,
          }}
        />
      )}
    </View>
  );
}
