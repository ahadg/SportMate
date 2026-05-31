import { startTransition, useDeferredValue, useState } from 'react';
import { Pressable, TextInput, View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { RadarMap, type RadarMarker } from '@/components/sportmate/radar-map';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SectionHeading } from '@/components/sportmate/section-heading';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { SurfaceCard } from '@/components/sportmate/surface-card';
import { useSportmateTheme } from '@/constants/sportmate-theme';
import { players, radiusChoices, sportLabels } from '@/data/mock-data';

export function ExploreScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const [radiusKm, setRadiusKm] = useState<(typeof radiusChoices)[number]>(50);
  const [sportFilter, setSportFilter] = useState<'All' | (typeof sportLabels)[number]>('All');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const twoColumn = width >= 980;

  const visiblePlayers = players.filter((player) => {
    const matchesRadius = player.distanceKm <= radiusKm;
    const matchesSport = sportFilter === 'All' || player.sport === sportFilter;
    const search = deferredQuery.trim().toLowerCase();
    const matchesQuery =
      search.length === 0 ||
      player.name.toLowerCase().includes(search) ||
      player.zone.toLowerCase().includes(search) ||
      player.usualCourt.toLowerCase().includes(search);

    return matchesRadius && matchesSport && matchesQuery;
  });

  const markers: RadarMarker[] = visiblePlayers.slice(0, 4).map((player) => ({
    id: player.id,
    x: player.markerX,
    y: player.markerY,
    label: player.name,
    meta: player.arrivalStatus,
    state: player.arrivalStatus.includes('Reached')
      ? 'arrived'
      : player.isNew
        ? 'new'
        : 'moving',
  }));

  const newPlayers = visiblePlayers.filter((p) => p.isNew).length;

  return (
    <ScreenShell>
      {/* Search + filters */}
      <Reveal delay={30}>
        <SurfaceCard>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: theme.stroke,
              backgroundColor: theme.canvas,
              paddingHorizontal: 14,
              paddingVertical: 12,
            }}>
            <AppText style={{ fontSize: 16 }}>🔍</AppText>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search players, areas, or clubs…"
              placeholderTextColor={theme.muted}
              style={{
                flex: 1,
                color: theme.ink,
                fontSize: 15,
                fontWeight: '500',
              }}
            />
            {query.length > 0 && (
              <Pressable onPress={() => setQuery('')}>
                <AppText tone="muted" style={{ fontSize: 16 }}>✕</AppText>
              </Pressable>
            )}
          </View>

          <View style={{ gap: 10 }}>
            <View style={{ gap: 6 }}>
              <AppText tone="muted" variant="eyebrow">
                Radius
              </AppText>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {radiusChoices.map((radius) => (
                  <FilterChip
                    key={radius}
                    label={`${radius} km`}
                    active={radiusKm === radius}
                    onPress={() => startTransition(() => setRadiusKm(radius))}
                  />
                ))}
              </View>
            </View>

            <View style={{ gap: 6 }}>
              <AppText tone="muted" variant="eyebrow">
                Sport
              </AppText>
              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                <FilterChip
                  label="All sports"
                  active={sportFilter === 'All'}
                  onPress={() => startTransition(() => setSportFilter('All'))}
                />
                {sportLabels.map((label) => (
                  <FilterChip
                    key={label}
                    label={label}
                    active={sportFilter === label}
                    onPress={() => startTransition(() => setSportFilter(label))}
                  />
                ))}
              </View>
            </View>
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Map + stats */}
      <View style={{ flexDirection: twoColumn ? 'row' : 'column', gap: 16 }}>
        <Reveal delay={70} style={{ flex: 1.4 }}>
          <RadarMap
            title="Live player radar"
            subtitle="New signups, players in transit, and confirmed arrivals."
            markers={markers}
          />
        </Reveal>

        <Reveal delay={100} style={{ flex: 1 }}>
          <SurfaceCard tone="accent" style={{ flex: 1, justifyContent: 'space-between' }}>
            <SectionHeading
              eyebrow="Auto alerts"
              title="Stay ready for new players"
            />

            <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
              <StatTile label="In radius" value={`${visiblePlayers.length}`} />
              <StatTile label="New today" value={`${newPlayers}`} />
              <StatTile label="Courts" value="18" />
            </View>

            <View style={{ gap: 8 }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  padding: 12,
                  borderRadius: 12,
                  backgroundColor: 'rgba(255,255,255,0.60)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.80)',
                }}>
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: '#22C55E',
                  }}
                />
                <AppText variant="bodyStrong" tone="accent">
                  Notifications active
                </AppText>
              </View>
              <AppText tone="muted" variant="caption">
                Alerts include sport, level, usual venue, and match type.
              </AppText>
            </View>
          </SurfaceCard>
        </Reveal>
      </View>

      {/* Player list */}
      <View style={{ gap: 12 }}>
        <AppText variant="bodyStrong" tone="muted">
          {visiblePlayers.length} players within {radiusKm} km
        </AppText>
        {visiblePlayers.map((player, index) => (
          <Reveal key={player.id} delay={140 + index * 20}>
            <PlayerCard player={player} screenWidth={width} />
          </Reveal>
        ))}
      </View>
    </ScreenShell>
  );
}

function PlayerCard({
  player,
  screenWidth,
}: {
  player: (typeof players)[number];
  screenWidth: number;
}) {
  const theme = useSportmateTheme();
  const isOnline =
    player.arrivalStatus.includes('now') ||
    player.arrivalStatus.includes('Reached') ||
    player.arrivalStatus.includes('Warm-up');

  return (
    <SurfaceCard tone="raised">
      <View style={{ flexDirection: 'row', gap: 14, alignItems: 'flex-start' }}>
        <AvatarBadge
          initials={player.initials}
          size={52}
          tone={player.isNew ? 'urgent' : 'accent'}
          showOnline={isOnline}
        />

        <View style={{ flex: 1, gap: 10 }}>
          <View
            style={{
              flexDirection: screenWidth >= 620 ? 'row' : 'column',
              justifyContent: 'space-between',
              gap: 8,
            }}>
            <View style={{ flex: 1, gap: 4 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <AppText variant="title">{player.name}</AppText>
                {player.isNew && <Pill label="New" tone="urgent" />}
              </View>
              <AppText tone="muted" variant="caption">
                {player.level} · {player.zone} · {player.distanceKm} km away
              </AppText>
            </View>
            <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
              <AppText variant="label" tone="gold" style={{ letterSpacing: 0.2 }}>
                ★ {player.rating.toFixed(1)}
              </AppText>
              <AppText tone="muted" variant="caption">
                ({player.reviews})
              </AppText>
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <SportBadge sport={player.sport} />
            {player.badges.slice(0, 2).map((badge) => (
              <Pill key={badge} label={badge} tone="neutral" />
            ))}
          </View>

          <AppText variant="caption" tone="muted">
            {player.note}
          </AppText>

          <View
            style={{
              flexDirection: screenWidth >= 620 ? 'row' : 'column',
              gap: 8,
            }}>
            <InfoTile
              label="Availability"
              value={player.availability}
              icon="🕐"
            />
            <InfoTile
              label="Usually at"
              value={player.usualCourt}
              icon="📍"
            />
            <InfoTile
              label="Status"
              value={player.arrivalStatus}
              icon={isOnline ? '🟢' : '🔵'}
            />
          </View>

          <View style={{ flexDirection: 'row', gap: 8 }}>
            <ActionButton label="Invite to match" tone="secondary" compact />
            <ActionButton label="Message" tone="ghost" compact />
          </View>
        </View>
      </View>
    </SurfaceCard>
  );
}

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  const theme = useSportmateTheme();

  return (
    <Pressable onPress={onPress}>
      <View
        style={{
          paddingHorizontal: 14,
          paddingVertical: 8,
          borderRadius: 999,
          backgroundColor: active ? theme.accent : theme.canvasRaised,
          borderWidth: 1,
          borderColor: active ? theme.accent : theme.stroke,
        }}>
        <AppText
          variant="label"
          style={{ color: active ? '#FFFFFF' : theme.muted, letterSpacing: 0.3 }}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <View
      style={{
        flexGrow: 1,
        minWidth: 90,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.68)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.80)',
        padding: 12,
        gap: 2,
        alignItems: 'center',
      }}>
      <AppText variant="metric">{value}</AppText>
      <AppText tone="muted" variant="caption">
        {label}
      </AppText>
    </View>
  );
}

function InfoTile({ label, value, icon }: { label: string; value: string; icon: string }) {
  const theme = useSportmateTheme();

  return (
    <View
      style={{
        flex: 1,
        minWidth: 140,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: theme.stroke,
        backgroundColor: theme.canvas,
        padding: 10,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
      }}>
      <AppText style={{ fontSize: 14 }}>{icon}</AppText>
      <View style={{ flex: 1, gap: 2 }}>
        <AppText tone="muted" variant="eyebrow">{label}</AppText>
        <AppText variant="caption">{value}</AppText>
      </View>
    </View>
  );
}
