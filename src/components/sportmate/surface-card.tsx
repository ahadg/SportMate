import { Platform } from 'react-native';
import { type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { HeroGradient, SportmateSpacing, useSportmateTheme } from '@/constants/sportmate-theme';

type SurfaceTone = 'default' | 'hero' | 'accent' | 'warm' | 'urgent' | 'sunken';

export function SurfaceCard({
  children,
  tone = 'default',
  style,
  noPadding,
}: {
  children: ReactNode;
  tone?: SurfaceTone;
  style?: StyleProp<ViewStyle>;
  noPadding?: boolean;
}) {
  const theme = useSportmateTheme();

  const toneStyles: Record<SurfaceTone, object> = {
    default: {
      backgroundColor: theme.surface,
      borderColor: theme.border,
    },
    hero: Platform.select({
      web: {
        backgroundImage: HeroGradient.web,
        borderColor: 'transparent',
      },
      default: {
        backgroundColor: HeroGradient.solid,
        borderColor: 'transparent',
      },
    }) as object,
    accent: {
      backgroundColor: theme.accentSurface,
      borderColor: theme.accentSurface,
    },
    warm: {
      backgroundColor: theme.warmSurface,
      borderColor: theme.warmSurface,
    },
    urgent: {
      backgroundColor: theme.urgentSurface,
      borderColor: theme.urgent,
    },
    sunken: {
      backgroundColor: theme.surfaceSunken,
      borderColor: theme.border,
    },
  };

  return (
    <View
      style={[
        {
          borderRadius: 16,
          borderCurve: 'continuous',
          borderWidth: 1,
          padding: noPadding ? 0 : 20,
          gap: SportmateSpacing.md,
          boxShadow: theme.shadow,
          overflow: 'hidden',
        },
        toneStyles[tone],
        style,
      ]}>
      {children}
    </View>
  );
}
