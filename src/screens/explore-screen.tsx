import { startTransition, useDeferredValue, useState } from 'react';
import { Pressable, ScrollView, TextInput, View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { RadarMap, type RadarMarker } from '@/components/sportmate/radar-map';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { SportColors, useSportmateTheme } from '@/constants/sportmate-theme';
import { players, radiusChoices, sportLabels } from '@/data/mock-data';

const SPORT_GRADIENTS: Record<string, string> = {
  Padel: 'linear-gradient(135deg, #7F1D1D 0%, #1C1C2E 100%)',
  Pickle: 'linear-gradient(135deg, #1E3A5F 0%, #0F2027 100%)',
  Tennis: 'linear-gradient(135deg, #78350F 0%, #1C1C2E 100%)',
};
const SPORT_SOLIDS: Record<string, string> = {
  Padel: '#7F1D1D',
  Pickle: '#1E3A5F',
  Tennis: '#78350F',
};

export function ExploreScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const edgePad = width >= 1024 ? 32 : width >= 768 ? 24 : 16;
  const [radiusKm, setRadiusKm] = useState<(typeof radiusChoices)[number]>(50);
  const [sportFilter, setSportFilter] = useState<'All' | (typeof sportLabels)[number]>('All');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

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

      {/* ── Search bar ── */}
      <Reveal delay={20}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            borderRadius: 16,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: theme.border,
            backgroundColor: theme.surface,
            paddingHorizontal: 16,
            height: 52,
            boxShadow: theme.shadow,
          }}>
          <AppText tone="faint" style={{ fontSize: 16 }}>⌕</AppText>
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
      </Reveal>

      {/* ── Filter pills ── */}
      <Reveal delay={40}>
        <View style={{ gap: 10 }}>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 8 }}>
              {(['All', ...sportLabels] as const).map((label) => (
                <FilterChip
                  key={label}
                  label={label}
                  active={sportFilter === label}
                  onPress={() => startTransition(() => setSportFilter(label as typeof sportFilter))}
                />
              ))}
              <View style={{ width: 1, height: 32, backgroundColor: theme.border, alignSelf: 'center', marginHorizontal: 4 }} />
              {radiusChoices.map((r) => (
                <FilterChip
                  key={r}
                  label={`${r} km`}
                  active={radiusKm === r}
                  onPress={() => startTransition(() => setRadiusKm(r))}
                />
              ))}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Players Near You — big horizontal profile cards ── */}
      <Reveal delay={70}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <AppText variant="title">Players Near You</AppText>
              <AppText variant="caption" tone="muted">
                {visiblePlayers.length} within {radiusKm} km
              </AppText>
            </View>
            <Pill label={`${visiblePlayers.filter((p) => p.isNew).length} new today`} tone="urgent" />
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {visiblePlayers.map((player) => (
                <PlayerProfileCard key={player.id} player={player} />
              ))}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Radar map ── */}
      <Reveal delay={100}>
        <RadarMap
          title="Live player radar"
          subtitle="New signups, players in transit, and confirmed arrivals."
          markers={markers}
        />
      </Reveal>

      {/* ── All players list ── */}
      <Reveal delay={130}>
        <View style={{ gap: 14 }}>
          <AppText variant="title">All Players</AppText>
          <View style={{ gap: 10 }}>
            {visiblePlayers.map((player) => (
              <PlayerListCard key={player.id} player={player} />
            ))}
          </View>
        </View>
      </Reveal>

    </ScreenShell>
  );
}

function PlayerProfileCard({ player }: { player: (typeof players)[number] }) {
  const theme = useSportmateTheme();
  const sportColor = SportColors[player.sport]?.pill ?? theme.accent;
  const isOnline =
    player.arrivalStatus.includes('now') ||
    player.arrivalStatus.includes('Reached') ||
    player.arrivalStatus.includes('Warm-up');

  const bannerStyle =
    typeof (globalThis as any).document !== 'undefined'
      ? { backgroundImage: SPORT_GRADIENTS[player.sport] ?? 'linear-gradient(135deg, #1C1C2E 0%, #0A0A0A 100%)' }
      : { backgroundColor: SPORT_SOLIDS[player.sport] ?? '#1C1C2E' };

  return (
    <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}>
      <View
        style={{
          width: 170,
          borderRadius: 22,
          borderCurve: 'continuous',
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: theme.border,
          backgroundColor: theme.surface,
          boxShadow: theme.shadow,
        }}>
        {/* Gradient top with avatar */}
        <View style={[{ height: 110, alignItems: 'center', justifyContent: 'center', position: 'relative' }, bannerStyle as any]}>
          {player.isNew && (
            <View style={{ position: 'absolute', top: 10, right: 10 }}>
              <Pill label="New" tone="urgent" />
            </View>
          )}
          <View
            style={{
              borderRadius: 36,
              borderWidth: 3,
              borderColor: isOnline ? theme.online : 'rgba(255,255,255,0.30)',
              padding: 3,
            }}>
            <AvatarBadge initials={player.initials} size={52} heroMode />
          </View>
        </View>
        {/* Details */}
        <View style={{ padding: 14, gap: 8 }}>
          <View style={{ gap: 2 }}>
            <AppText variant="bodyStrong" style={{ fontSize: 14 }}>{player.name}</AppText>
            <AppText variant="caption" tone="muted">{player.zone} · {player.distanceKm} km</AppText>
          </View>
          <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
            <SportBadge sport={player.sport} small />
            <AppText style={{ color: theme.gold, fontSize: 11, fontWeight: '700' }}>
              ★ {player.rating}
            </AppText>
          </View>
          <View
            style={{
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 8,
              backgroundColor: sportColor + '15',
            }}>
            <AppText style={{ fontSize: 10, color: sportColor, fontWeight: '600' }}>
              {player.level}
            </AppText>
          </View>
          <ActionButton label="Invite" tone="primary" compact />
        </View>
      </View>
    </Pressable>
  );
}

function PlayerListCard({ player }: { player: (typeof players)[number] }) {
  const theme = useSportmateTheme();
  const sportColor = SportColors[player.sport]?.pill ?? theme.accent;
  const isOnline =
    player.arrivalStatus.includes('now') ||
    player.arrivalStatus.includes('Reached') ||
    player.arrivalStatus.includes('Warm-up');

  return (
    <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}>
      <View
        style={{
          borderRadius: 18,
          borderCurve: 'continuous',
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: theme.border,
          backgroundColor: theme.surface,
          flexDirection: 'row',
          boxShadow: theme.shadow,
        }}>
        <View style={{ width: 4, backgroundColor: sportColor }} />
        <View style={{ flex: 1, padding: 16, gap: 12 }}>
          <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
            <AvatarBadge initials={player.initials} size={50} showOnline={isOnline} />
            <View style={{ flex: 1, gap: 4 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ gap: 2 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <AppText variant="bodyStrong">{player.name}</AppText>
                    {player.isNew && <Pill label="New" tone="urgent" />}
                  </View>
                  <AppText variant="caption" tone="muted">
                    {player.level} · {player.zone}
                  </AppText>
                </View>
                <AppText style={{ color: theme.gold, fontWeight: '700', fontSize: 12 }}>
                  ★ {player.rating}
                </AppText>
              </View>
              <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                <SportBadge sport={player.sport} small />
                {player.badges.slice(0, 2).map((b) => (
                  <Pill key={b} label={b} tone="default" />
                ))}
              </View>
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              gap: 8,
              padding: 10,
              borderRadius: 12,
              backgroundColor: theme.surfaceSunken,
            }}>
            <View style={{ flex: 1, gap: 1 }}>
              <AppText style={{ fontSize: 10, color: theme.faint, fontWeight: '600', letterSpacing: 0.8 }}>STATUS</AppText>
              <AppText variant="caption" style={{ fontWeight: '600', color: isOnline ? theme.online : theme.ink }}>
                {player.arrivalStatus}
              </AppText>
            </View>
            <View style={{ width: 1, backgroundColor: theme.border }} />
            <View style={{ flex: 1, gap: 1 }}>
              <AppText style={{ fontSize: 10, color: theme.faint, fontWeight: '600', letterSpacing: 0.8 }}>AVAILABLE</AppText>
              <AppText variant="caption" style={{ fontWeight: '600' }}>{player.availability}</AppText>
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 8 }}>
            <ActionButton label="Invite to match" tone="primary" compact />
            <ActionButton label="Message" tone="ghost" compact />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

function FilterChip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  const theme = useSportmateTheme();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
      <View
        style={{
          paddingHorizontal: 16,
          paddingVertical: 9,
          borderRadius: 999,
          backgroundColor: active ? theme.accent : theme.surface,
          borderWidth: 1.5,
          borderColor: active ? theme.accent : theme.border,
          boxShadow: active ? undefined : theme.shadow,
        }}>
        <AppText
          variant="label"
          style={{ color: active ? '#FFFFFF' : theme.muted, fontSize: 12, fontWeight: '600' }}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}
