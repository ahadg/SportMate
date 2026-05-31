import { startTransition, useDeferredValue, useState } from 'react';
import { Pressable, ScrollView, TextInput, View, useWindowDimensions } from 'react-native';

import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { RadarMap, type RadarMarker } from '@/components/sportmate/radar-map';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { CourtGradients, SportColors, useSportmateTheme } from '@/constants/sportmate-theme';
import { useSportmateStore } from '@/store/sportmate-store';
import type { PlayerCard, SportLabel } from '@/types/sportmate';

const isWeb = typeof (globalThis as any).document !== 'undefined';

// Sport-specific gradient tops for profile cards (deeper/richer tones)
const SPORT_BANNER: Record<string, { web: string; solid: string }> = {
  Padel:  { web: 'linear-gradient(140deg, #5C0A2A 0%, #13112B 100%)', solid: '#5C0A2A' },
  Pickle: { web: 'linear-gradient(140deg, #003A5C 0%, #13112B 100%)', solid: '#003A5C' },
  Tennis: { web: 'linear-gradient(140deg, #4A3000 0%, #13112B 100%)', solid: '#4A3000' },
};

const bannerStyle = (sport: string): object => {
  const g = SPORT_BANNER[sport] ?? SPORT_BANNER['Padel']!;
  return isWeb ? { backgroundImage: g.web } : { backgroundColor: g.solid };
};

export function ExploreScreen() {
  const theme = useSportmateTheme();
  const players = useSportmateStore((state) => state.players);
  const radiusChoices = useSportmateStore((state) => state.radiusChoices);
  const sportLabels = useSportmateStore((state) => state.sportLabels);
  const { width } = useWindowDimensions();
  const edgePad = width >= 1024 ? 32 : width >= 768 ? 24 : 16;
  const [radiusKm, setRadiusKm] = useState<number>(50);
  const [sportFilter, setSportFilter] = useState<'All' | SportLabel>('All');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const visiblePlayers = players.filter((p) => {
    const matchesRadius = p.distanceKm <= radiusKm;
    const matchesSport = sportFilter === 'All' || p.sport === sportFilter;
    const s = deferredQuery.trim().toLowerCase();
    return matchesRadius && matchesSport &&
      (!s || p.name.toLowerCase().includes(s) || p.zone.toLowerCase().includes(s) ||
       p.usualCourt.toLowerCase().includes(s));
  });

  const markers: RadarMarker[] = visiblePlayers.slice(0, 4).map((p) => ({
    id: p.id, x: p.markerX, y: p.markerY, label: p.name, meta: p.arrivalStatus,
    state: p.arrivalStatus.includes('Reached') ? 'arrived' : p.isNew ? 'new' : 'moving',
  }));

  return (
    <ScreenShell>

      {/* ── Search bar ── */}
      <Reveal delay={20}>
        <View style={{
          flexDirection: 'row', alignItems: 'center', gap: 10,
          borderRadius: 16, borderWidth: 1.5, borderColor: theme.border,
          backgroundColor: theme.surfaceRaised, paddingHorizontal: 16, height: 52,
        }}>
          <AppText style={{ fontSize: 18, color: theme.muted }}>⌕</AppText>
          <TextInput
            value={query} onChangeText={setQuery}
            placeholder="Search players, areas, clubs…"
            placeholderTextColor={theme.faint}
            style={{ flex: 1, color: theme.ink, fontSize: 15, fontWeight: '500' }}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')}>
              <AppText style={{ fontSize: 14, color: theme.faint }}>✕</AppText>
            </Pressable>
          )}
        </View>
      </Reveal>

      {/* ── Filter chips ── */}
      <Reveal delay={40}>
        <View style={{ marginHorizontal: -edgePad }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: edgePad, gap: 8 }}>
            {(['All', ...sportLabels] as const).map((label) => (
              <FilterChip key={label} label={label}
                active={sportFilter === label}
                onPress={() => startTransition(() => setSportFilter(label as typeof sportFilter))} />
            ))}
            <View style={{ width: 1, height: 28, backgroundColor: theme.border, alignSelf: 'center', marginHorizontal: 4 }} />
            {radiusChoices.map((r) => (
              <FilterChip key={r} label={`${r} km`}
                active={radiusKm === r}
                onPress={() => startTransition(() => setRadiusKm(r))} />
            ))}
          </ScrollView>
        </View>
      </Reveal>

      {/* ── Players Near You — profile card carousel ── */}
      <Reveal delay={65}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <View style={{ gap: 2 }}>
              <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
                Players Near You
              </AppText>
              <AppText style={{ fontSize: 12, color: theme.muted }}>
                {visiblePlayers.length} within {radiusKm} km
              </AppText>
            </View>
            <View style={{
              backgroundColor: theme.urgent, borderRadius: 20,
              paddingHorizontal: 10, paddingVertical: 4,
            }}>
              <AppText style={{ fontSize: 11, fontWeight: '800', color: '#FFF', letterSpacing: 0.5 }}>
                {visiblePlayers.filter(p => p.isNew).length} NEW
              </AppText>
            </View>
          </View>

          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {visiblePlayers.map((player) => (
                <PlayerProfileCard key={player.id} player={player} />
              ))}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Radar map ── */}
      <Reveal delay={95}>
        <View style={{ gap: 12 }}>
          <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
            Live Radar
          </AppText>
          <RadarMap
            title="Player radar · Dubai"
            subtitle="New signups, players in transit, and confirmed arrivals."
            markers={markers}
          />
        </View>
      </Reveal>

      {/* ── All players list ── */}
      <Reveal delay={120}>
        <View style={{ gap: 16 }}>
          <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
            All Players
          </AppText>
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

function PlayerProfileCard({ player }: { player: PlayerCard }) {
  const theme = useSportmateTheme();
  const sportColor = SportColors[player.sport]?.pill ?? theme.accent;
  const isOnline = player.arrivalStatus.includes('now') ||
    player.arrivalStatus.includes('Reached') || player.arrivalStatus.includes('Warm-up');

  return (
    <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.88 : 1 })}>
      <View style={{
        width: 162, borderRadius: 22, overflow: 'hidden',
        borderWidth: 1, borderColor: theme.border,
        backgroundColor: theme.surface, boxShadow: theme.shadow,
      }}>
        {/* Gradient top */}
        <View style={[{ height: 108, alignItems: 'center', justifyContent: 'center', position: 'relative' },
          bannerStyle(player.sport) as any]}>
          {player.isNew && (
            <View style={{
              position: 'absolute', top: 10, right: 10,
              backgroundColor: theme.urgent, borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3,
            }}>
              <AppText style={{ fontSize: 9, fontWeight: '800', color: '#FFF', letterSpacing: 0.5 }}>NEW</AppText>
            </View>
          )}
          <View style={{
            borderRadius: 34, borderWidth: 3,
            borderColor: isOnline ? sportColor : 'rgba(255,255,255,0.20)', padding: 3,
          }}>
            <AvatarBadge initials={player.initials} size={50} heroMode />
          </View>
        </View>
        {/* Details */}
        <View style={{ padding: 13, gap: 8 }}>
          <View style={{ gap: 2 }}>
            <AppText style={{ fontSize: 14, fontWeight: '800', color: theme.ink, letterSpacing: -0.2 }}>
              {player.name}
            </AppText>
            <AppText style={{ fontSize: 11, color: theme.muted }}>{player.zone} · {player.distanceKm} km</AppText>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <SportBadge sport={player.sport} small />
            <AppText style={{ color: theme.gold, fontWeight: '800', fontSize: 11 }}>★ {player.rating}</AppText>
          </View>
          <View style={{
            paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8,
            backgroundColor: sportColor + '18',
          }}>
            <AppText style={{ fontSize: 10, color: sportColor, fontWeight: '700' }} numberOfLines={1}>
              {player.level}
            </AppText>
          </View>
          <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
            <View style={{
              height: 34, borderRadius: 10, backgroundColor: theme.accent,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <AppText style={{ fontSize: 11, fontWeight: '800', color: theme.accentOnDark, letterSpacing: 0.5 }}>
                INVITE
              </AppText>
            </View>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

function PlayerListCard({ player }: { player: PlayerCard }) {
  const theme = useSportmateTheme();
  const sportColor = SportColors[player.sport]?.pill ?? theme.accent;
  const isOnline = player.arrivalStatus.includes('now') ||
    player.arrivalStatus.includes('Reached') || player.arrivalStatus.includes('Warm-up');

  return (
    <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
      <View style={{
        borderRadius: 18, overflow: 'hidden',
        borderWidth: 1, borderColor: theme.border,
        backgroundColor: theme.surface, flexDirection: 'row',
        boxShadow: theme.shadow,
      }}>
        <View style={{ width: 4, backgroundColor: sportColor }} />
        <View style={{ flex: 1, padding: 16, gap: 12 }}>
          {/* Header row */}
          <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
            <AvatarBadge initials={player.initials} size={50} showOnline={isOnline} />
            <View style={{ flex: 1, gap: 5 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ gap: 2 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <AppText style={{ fontSize: 15, fontWeight: '800', color: theme.ink }}>{player.name}</AppText>
                    {player.isNew && (
                      <View style={{ backgroundColor: theme.urgent, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 }}>
                        <AppText style={{ fontSize: 9, fontWeight: '800', color: '#FFF', letterSpacing: 0.5 }}>NEW</AppText>
                      </View>
                    )}
                  </View>
                  <AppText style={{ fontSize: 12, color: theme.muted }}>{player.level} · {player.zone}</AppText>
                </View>
                <AppText style={{ color: theme.gold, fontWeight: '800', fontSize: 13 }}>★ {player.rating}</AppText>
              </View>
              <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                <SportBadge sport={player.sport} small />
                {player.badges.slice(0, 2).map((b) => (
                  <Pill key={b} label={b} tone="default" />
                ))}
              </View>
            </View>
          </View>

          {/* Info panel */}
          <View style={{
            flexDirection: 'row', gap: 0, borderRadius: 12,
            overflow: 'hidden', borderWidth: 1, borderColor: theme.border,
            backgroundColor: theme.surfaceSunken,
          }}>
            <View style={{ flex: 1, padding: 10, gap: 3 }}>
              <AppText style={{ fontSize: 9, color: theme.faint, fontWeight: '700', letterSpacing: 1 }}>STATUS</AppText>
              <AppText style={{ fontSize: 12, fontWeight: '700', color: isOnline ? theme.online : theme.ink }}>
                {player.arrivalStatus}
              </AppText>
            </View>
            <View style={{ width: 1, backgroundColor: theme.border }} />
            <View style={{ flex: 1, padding: 10, gap: 3 }}>
              <AppText style={{ fontSize: 9, color: theme.faint, fontWeight: '700', letterSpacing: 1 }}>AVAILABLE</AppText>
              <AppText style={{ fontSize: 12, fontWeight: '700', color: theme.ink }}>{player.availability}</AppText>
            </View>
          </View>

          {/* Actions */}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1, flex: 1 })}>
              <View style={{
                height: 36, borderRadius: 10, backgroundColor: theme.accent,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <AppText style={{ fontSize: 11, fontWeight: '800', color: theme.accentOnDark, letterSpacing: 0.4 }}>
                  INVITE TO MATCH
                </AppText>
              </View>
            </Pressable>
            <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
              <View style={{
                height: 36, paddingHorizontal: 16, borderRadius: 10,
                borderWidth: 1.5, borderColor: theme.border,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <AppText style={{ fontSize: 11, fontWeight: '700', color: theme.muted, letterSpacing: 0.4 }}>
                  MESSAGE
                </AppText>
              </View>
            </Pressable>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

function FilterChip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  const theme = useSportmateTheme();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}>
      <View style={{
        paddingHorizontal: 16, paddingVertical: 9, borderRadius: 999,
        backgroundColor: active ? theme.accent : theme.surfaceRaised,
        borderWidth: 1.5, borderColor: active ? theme.accent : theme.border,
      }}>
        <AppText style={{
          fontSize: 12, fontWeight: '700',
          color: active ? theme.accentOnDark : theme.muted,
          letterSpacing: active ? 0.3 : 0,
        }}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}
