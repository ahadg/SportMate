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

  const stateColors = {
    new: theme.urgent,
    moving: theme.warm,
    arrived: theme.online,
  } as const;

  const stateLabel = {
    new: 'New player',
    moving: 'Travelling in',
    arrived: 'Reached venue',
  } as const;

  return (
    <SurfaceCard tone="default">
      <View style={{ gap: 4 }}>
        <AppText variant="title">{title}</AppText>
        <AppText tone="muted" variant="caption">
          {subtitle}
        </AppText>
      </View>

      <View
        style={{
          height: 280,
          borderRadius: 16,
          backgroundColor: theme.map,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: theme.stroke,
        }}>
        {[20, 40, 60, 80].map((line) => (
          <View
            key={`v-${line}`}
            style={{
              position: 'absolute',
              left: `${line}%`,
              top: 0,
              bottom: 0,
              width: 1,
              backgroundColor: theme.stroke,
              opacity: 0.5,
            }}
          />
        ))}
        {[20, 40, 60, 80].map((line) => (
          <View
            key={`h-${line}`}
            style={{
              position: 'absolute',
              top: `${line}%`,
              left: 0,
              right: 0,
              height: 1,
              backgroundColor: theme.stroke,
              opacity: 0.5,
            }}
          />
        ))}

        <View
          style={{
            position: 'absolute',
            width: 210,
            height: 210,
            borderRadius: 999,
            borderWidth: 1,
            borderColor: theme.accent,
            opacity: 0.18,
            alignSelf: 'center',
            top: 35,
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: 136,
            height: 136,
            borderRadius: 999,
            borderWidth: 1,
            borderColor: theme.accent,
            opacity: 0.26,
            alignSelf: 'center',
            top: 72,
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: 18,
            height: 18,
            borderRadius: 999,
            backgroundColor: theme.accent,
            alignSelf: 'center',
            top: 131,
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: 34,
            height: 34,
            borderRadius: 999,
            backgroundColor: theme.accentLight,
            borderWidth: 2,
            borderColor: theme.accent,
            alignSelf: 'center',
            top: 123,
          }}
        />

        {markers.map((marker) => (
          <View
            key={marker.id}
            style={{
              position: 'absolute',
              left: `${marker.x}%`,
              top: `${marker.y}%`,
              gap: 5,
            }}>
            <View
              style={{
                width: 13,
                height: 13,
                borderRadius: 999,
                backgroundColor: stateColors[marker.state],
                borderWidth: 2,
                borderColor: theme.canvasRaised,
              }}
            />
            <View
              style={{
                maxWidth: 130,
                paddingHorizontal: 9,
                paddingVertical: 7,
                borderRadius: 12,
                backgroundColor: theme.canvasRaised,
                borderWidth: 1,
                borderColor: theme.stroke,
                gap: 2,
              }}>
              <AppText variant="caption" style={{ fontWeight: '700' }}>
                {marker.label}
              </AppText>
              <AppText tone="muted" variant="caption">
                {marker.meta}
              </AppText>
            </View>
          </View>
        ))}
      </View>

      <View style={{ flexDirection: 'row', gap: 14, flexWrap: 'wrap' }}>
        {(Object.entries(stateColors) as [keyof typeof stateColors, string][]).map(
          ([state, color]) => (
            <LegendSwatch key={state} color={color} label={stateLabel[state]} />
          )
        )}
      </View>
    </SurfaceCard>
  );
}

function LegendSwatch({ color, label }: { color: string; label: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <View style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: color }} />
      <AppText tone="muted" variant="caption">
        {label}
      </AppText>
    </View>
  );
}
