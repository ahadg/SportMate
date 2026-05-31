import { type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { SportmateSpacing, useSportmateTheme } from '@/constants/sportmate-theme';

type SurfaceTone = 'default' | 'accent' | 'warm' | 'contrast' | 'raised' | 'urgent';

export function SurfaceCard({
  children,
  tone = 'default',
  style,
  leftAccentColor,
}: {
  children: ReactNode;
  tone?: SurfaceTone;
  style?: StyleProp<ViewStyle>;
  leftAccentColor?: string;
}) {
  const theme = useSportmateTheme();

  const config = {
    default: {
      backgroundColor: theme.panel,
      borderColor: theme.stroke,
      shadow: theme.shadowSoft,
    },
    accent: {
      backgroundColor: theme.panelAccent,
      borderColor: theme.ring,
      shadow: theme.shadowSoft,
    },
    warm: {
      backgroundColor: theme.panelWarm,
      borderColor: theme.stroke,
      shadow: theme.shadowSoft,
    },
    contrast: {
      backgroundColor: theme.panelContrast,
      borderColor: 'rgba(255,255,255,0.06)',
      shadow: theme.shadowStrong,
    },
    raised: {
      backgroundColor: theme.canvasRaised,
      borderColor: theme.stroke,
      shadow: theme.shadowSoft,
    },
    urgent: {
      backgroundColor: theme.panelUrgent,
      borderColor: theme.urgentLight,
      shadow: theme.shadowUrgent,
    },
  }[tone];

  return (
    <View
      style={[
        {
          borderRadius: 20,
          borderCurve: 'continuous',
          backgroundColor: config.backgroundColor,
          borderWidth: 1,
          borderColor: config.borderColor,
          padding: 18,
          gap: SportmateSpacing.md,
          boxShadow: config.shadow,
          overflow: 'hidden',
          flexDirection: leftAccentColor ? 'row' : 'column',
        },
        style,
      ]}>
      {leftAccentColor && (
        <View
          style={{
            width: 3,
            borderRadius: 3,
            backgroundColor: leftAccentColor,
            alignSelf: 'stretch',
          }}
        />
      )}
      <View style={{ flex: leftAccentColor ? 1 : undefined, gap: SportmateSpacing.md }}>
        {children}
      </View>
    </View>
  );
}
