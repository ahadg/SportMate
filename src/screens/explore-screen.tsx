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
  const twoColumn = width >= 900;

  const visiblePlayers = players.filter((p) => {
    const matchesRadius = p.distanceKm <= radiusKm;
    const matchesSport = sportFilter === 'All' || p.sport === sportFilter;
    const s = deferredQuery.trim().toLowerCase();
    const matchesQuery =
      !s ||
      p.name.toLowerCase().includes(s) ||
      p.zone.toLowerCase().includes(s) ||
      p.usualCourt.toLowerCase().includes(s);
    return matchesRadius && matchesSport && matchesQuery;
  });

  const markers: RadarMarker[] = visiblePlayers.slice(0, 4).map((p) => ({
    id: p.id,
    x: p.markerX,
    y: p.markerY,
    label: p.name,
    meta: p.arrivalStatus,
    state: p.arrivalStatus.includes('Reached') ? 'arrived' : p.isNew ? 'new' : 'moving',
  }));

  return (
    <ScreenShell>
      {/* Search + filters */}
      <Reveal delay={20}>
        <SurfaceCard>
          {/* Search input */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: theme.border,
              backgroundColor: theme.surfaceSunken,
              paddingHorizontal: 14,
              height: 46,
            }}>
            <AppText tone="faint" style={{ fontSize: 15 }}>
              ⌕
            </AppText>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search players, areas, clubs…"
              placeholderTextColor={theme.faint}
              style={{ flex: 1, color: theme.ink, fontSize: 15, fontWeight: '400' }}
            />
            {query.length > 0 && (
              <Pressable onPress={() => setQuery('')}>
                <AppText tone="faint" style={{ fontSize: 14 }}>✕</AppText>
              </Pressable>
            )}
          </View>

          {/* Radius */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <AppText variant="caption" tone="muted" style={{ width: 46 }}>Radius</AppText>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {radiusChoices.map((r) => (
                <FilterChip
                  key={r}
                  label={`${r} km`}
                  active={radiusKm === r}
                  onPress={() => startTransition(() => setRadiusKm(r))}
                />
              ))}
            </View>
          </View>

          {/* Sport */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <AppText variant="caption" tone="muted" style={{ width: 46 }}>Sport</AppText>
            <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
              <FilterChip
                label="All"
                active={sportFilter === 'All'}
                onPress={() => startTransition(() => setSportFilter('All'))}
              />
              {sportLabels.map((l) => (
                <FilterChip
                  key={l}
                  label={l}
                  active={sportFilter === l}
                  onPress={() => startTransition(() => setSportFilter(l))}
                />
              ))}
            </View>
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Map + stats */}
      <View style={{ flexDirection: twoColumn ? 'row' : 'column', gap: 16 }}>
        <Reveal delay={60} style={{ flex: 1.4 }}>
          <RadarMap
            title="Live player radar"
            subtitle="New signups, players in transit, and confirmed arrivals."
            markers={markers}
          />
        </Reveal>

        <Reveal delay={90} style={{ flex: 1 }}>
          <SurfaceCard tone="accent" style={{ flex: 1 }}>
            <SectionHeading eyebrow="Auto alerts" title="Stay ready" />
            <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
              {[
                { label: String(visiblePlayers.length), sub: 'In radius' },
                { label: String(visiblePlayers.filter((p) => p.isNew).length), sub: 'New today' },
                { label: '18', sub: 'Courts' },
              ].map((s) => (
                <View
                  key={s.sub}
                  style={{
                    flexGrow: 1,
                    minWidth: 80,
                    borderRadius: 12,
                    backgroundColor: 'rgba(255,255,255,0.55)',
                    padding: 12,
                    alignItems: 'center',
                    gap: 2,
                  }}>
                  <AppText variant="metric" style={{ fontSize: 28 }}>{s.label}</AppText>
                  <AppText variant="caption" tone="muted">{s.sub}</AppText>
                </View>
              ))}
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                padding: 12,
                borderRadius: 10,
                backgroundColor: 'rgba(255,255,255,0.55)',
              }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.online }} />
              <AppText variant="bodyStrong" tone="accent">Notifications active</AppText>
            </View>
          </SurfaceCard>
        </Reveal>
      </View>

      {/* Player list */}
      <View style={{ gap: 10 }}>
        <AppText variant="caption" tone="muted">
          {visiblePlayers.length} players within {radiusKm} km
        </AppText>
        {visiblePlayers.map((player, i) => (
          <Reveal key={player.id} delay={130 + i * 15}>
            <PlayerCard player={player} />
          </Reveal>
        ))}
      </View>
    </ScreenShell>
  );
}

function PlayerCard({ player }: { player: (typeof players)[number] }) {
  const theme = useSportmateTheme();
  const isOnline =
    player.arrivalStatus.includes('now') ||
    player.arrivalStatus.includes('Reached') ||
    player.arrivalStatus.includes('Warm-up');

  return (
    <SurfaceCard>
      <View style={{ flexDirection: 'row', gap: 14, alignItems: 'flex-start' }}>
        <AvatarBadge initials={player.initials} size={52} showOnline={isOnline} />

        <View style={{ flex: 1, gap: 10 }}>
          {/* Name + rating */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
            <View style={{ flex: 1, gap: 3 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <AppText variant="title">{player.name}</AppText>
                {player.isNew && <Pill label="New" tone="urgent" />}
              </View>
              <AppText variant="caption" tone="muted">
                {player.level} · {player.zone} · {player.distanceKm} km away
              </AppText>
            </View>
            <AppText
              variant="caption"
              style={{ color: theme.gold, fontWeight: '600', whiteSpace: 'nowrap' } as any}>
              ★ {player.rating.toFixed(1)} ({player.reviews})
            </AppText>
          </View>

          {/* Sport + badges */}
          <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            <SportBadge sport={player.sport} />
            {player.badges.slice(0, 2).map((b) => (
              <Pill key={b} label={b} tone="default" />
            ))}
          </View>

          <AppText variant="caption" tone="muted" style={{ lineHeight: 20 }}>
            {player.note}
          </AppText>

          {/* Info row */}
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            <InfoCell label="Available" value={player.availability} />
            <InfoCell label="Usually at" value={player.usualCourt.split(',')[0]} />
            <InfoCell label="Status" value={player.arrivalStatus} accent={isOnline} />
          </View>

          {/* Actions */}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <ActionButton label="Invite to match" tone="secondary" compact />
            <ActionButton label="Message" tone="ghost" compact />
          </View>
        </View>
      </View>
    </SurfaceCard>
  );
}

function FilterChip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  const theme = useSportmateTheme();
  return (
    <Pressable onPress={onPress}>
      <View
        style={{
          paddingHorizontal: 14,
          paddingVertical: 7,
          borderRadius: 999,
          backgroundColor: active ? theme.accent : theme.surfaceSunken,
          borderWidth: 1,
          borderColor: active ? theme.accent : theme.border,
        }}>
        <AppText
          variant="label"
          style={{ color: active ? '#FFFFFF' : theme.muted, fontSize: 11 }}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}

function InfoCell({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  const theme = useSportmateTheme();
  return (
    <View
      style={{
        flex: 1,
        minWidth: 120,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: theme.border,
        backgroundColor: theme.surfaceSunken,
        paddingHorizontal: 12,
        paddingVertical: 9,
        gap: 2,
      }}>
      <AppText variant="eyebrow" tone="faint" style={{ fontSize: 10 }}>{label}</AppText>
      <AppText
        variant="caption"
        style={{ fontWeight: '500', color: accent ? theme.online : theme.ink }}>
        {value}
      </AppText>
    </View>
  );
}
