import { View } from 'react-native';

import { useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

export function AvatarBadge({
  initials,
  size = 48,
  showOnline = false,
  heroMode = false,
}: {
  initials: string;
  size?: number;
  showOnline?: boolean;
  heroMode?: boolean;
}) {
  const theme = useSportmateTheme();
  const dotSize = Math.round(size * 0.27);

  return (
    <View style={{ width: size, height: size }}>
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: heroMode ? 'rgba(255,255,255,0.12)' : theme.accentSurface,
          borderWidth: 1.5,
          borderColor: heroMode ? 'rgba(255,255,255,0.25)' : theme.accent,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <AppText
          variant="label"
          style={{
            fontSize: size * 0.3,
            lineHeight: size * 0.36,
            color: heroMode ? '#FFFFFF' : theme.accent,
            letterSpacing: 0,
          }}>
          {initials}
        </AppText>
      </View>

      {showOnline && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: theme.online,
            borderWidth: 2,
            borderColor: heroMode ? theme.heroSolid : theme.surface,
          }}
        />
      )}
    </View>
  );
}
