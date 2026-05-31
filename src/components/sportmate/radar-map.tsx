import { View } from 'react-native';

import { useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';
import { SurfaceCard } from '@/components/sportmate/surface-card';

export type RadarMarker = {
  id: string;
  x: number;
  y: number;
  label: string;
  meta: string;
  state: 'new' | 'moving' | 'arrived';
};

export function RadarMap({
  title,
  subtitle,
  markers,
}: {
  title: string;
  subtitle: string;
  markers: RadarMarker[];
}) {
  const theme = useSportmateTheme();

  const stateConfig = {
    new: { color: theme.urgent, label: 'New signup' },
    moving: { color: theme.warm, label: 'Travelling in' },
    arrived: { color: theme.online, label: 'On court' },
  } as const;

  return (
    <SurfaceCard>
      <View style={{ gap: 2 }}>
        <AppText variant="title">{title}</AppText>
        <AppText variant="caption" tone="muted">{subtitle}</AppText>
      </View>

      <View
        style={{
          height: 280,
          borderRadius: 14,
          backgroundColor: theme.surfaceSunken,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: theme.border,
        }}>
        {/* Grid lines */}
        {[20, 40, 60, 80].map((n) => (
          <View
            key={`v${n}`}
            style={{
              position: 'absolute',
              left: `${n}%`,
              top: 0,
              bottom: 0,
              width: 1,
              backgroundColor: theme.border,
            }}
          />
        ))}
        {[20, 40, 60, 80].map((n) => (
          <View
            key={`h${n}`}
            style={{
              position: 'absolute',
              top: `${n}%`,
              left: 0,
              right: 0,
              height: 1,
              backgroundColor: theme.border,
            }}
          />
        ))}

        {/* Radar rings */}
        <View
          style={{
            position: 'absolute',
            width: 210,
            height: 210,
            borderRadius: 105,
            borderWidth: 1,
            borderColor: theme.accent,
            opacity: 0.15,
            alignSelf: 'center',
            top: 35,
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: 130,
            height: 130,
            borderRadius: 65,
            borderWidth: 1,
            borderColor: theme.accent,
            opacity: 0.25,
            alignSelf: 'center',
            top: 75,
          }}
        />

        {/* Center dot (you) */}
        <View
          style={{
            position: 'absolute',
            width: 16,
            height: 16,
            borderRadius: 8,
            backgroundColor: theme.accent,
            alignSelf: 'center',
            top: 132,
            borderWidth: 2,
            borderColor: theme.surface,
          }}
        />

        {/* Markers */}
        {markers.map((m) => (
          <View
            key={m.id}
            style={{
              position: 'absolute',
              left: `${m.x}%`,
              top: `${m.y}%`,
              gap: 4,
            }}>
            <View
              style={{
                width: 11,
                height: 11,
                borderRadius: 6,
                backgroundColor: stateConfig[m.state].color,
                borderWidth: 2,
                borderColor: theme.surface,
              }}
            />
            <View
              style={{
                maxWidth: 126,
                paddingHorizontal: 8,
                paddingVertical: 6,
                borderRadius: 10,
                backgroundColor: theme.surface,
                borderWidth: 1,
                borderColor: theme.border,
                gap: 1,
              }}>
              <AppText variant="caption" style={{ fontWeight: '600', fontSize: 12 }}>
                {m.label}
              </AppText>
              <AppText variant="caption" tone="muted" style={{ fontSize: 11 }}>
                {m.meta}
              </AppText>
            </View>
          </View>
        ))}
      </View>

      {/* Legend */}
      <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap' }}>
        {(Object.entries(stateConfig) as [keyof typeof stateConfig, typeof stateConfig[keyof typeof stateConfig]][]).map(
          ([, cfg]) => (
            <View key={cfg.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <View
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: cfg.color,
                }}
              />
              <AppText variant="caption" tone="muted">{cfg.label}</AppText>
            </View>
          )
        )}
      </View>
    </SurfaceCard>
  );
}
