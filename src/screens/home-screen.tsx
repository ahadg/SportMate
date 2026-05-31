import { Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { CourtGradients, SportColors, useSportmateTheme } from '@/constants/sportmate-theme';
import { coaches, featuredCourts, players, tournaments } from '@/data/mock-data';

const gradientStyle = (i: number): object =>
  Platform.select({
    web: { backgroundImage: CourtGradients[i % CourtGradients.length]!.web },
    default: { backgroundColor: CourtGradients[i % CourtGradients.length]!.solid },
  }) as object;

const QUICK_ACTIONS = [
  { icon: '🎾', label: 'Book Court', sub: '4 open tonight', color: '#E11D48' },
  { icon: '🏓', label: 'Join Match', sub: '8 games live', color: '#2563EB' },
  { icon: '🏆', label: 'Get Coach', sub: 'Today 6:15 PM', color: '#D97706' },
  { icon: '🛍️', label: 'Gear Market', sub: '12 items near', color: '#059669' },
] as const;

export function HomeScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const edgePad = width >= 1024 ? 32 : width >= 768 ? 24 : 16;

  return (
    <ScreenShell>

      {/* ── Active Now (stories bar) ── */}
      <Reveal delay={20}>
        <View style={{ gap: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText variant="title">Active Now</AppText>
            <Pressable>
              <AppText variant="caption" tone="accent">See all →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 18 }}>
              {players.map((p) => {
                const isOnline =
                  p.arrivalStatus.includes('now') ||
                  p.arrivalStatus.includes('Reached') ||
                  p.arrivalStatus.includes('Warm-up');
                return (
                  <Pressable
                    key={p.id}
                    style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1, alignItems: 'center', gap: 6, width: 64 })}>
                    <View
                      style={{
                        borderRadius: 36,
                        borderWidth: 2.5,
                        borderColor: isOnline ? theme.online : theme.border,
                        padding: 2,
                      }}>
                      <AvatarBadge initials={p.initials} size={50} />
                    </View>
                    <AppText style={{ fontSize: 11, textAlign: 'center', color: theme.muted }} numberOfLines={1}>
                      {p.name.split(' ')[0]}
                    </AppText>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Tonight's booking hero ── */}
      <Reveal delay={50}>
        <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.94 : 1 })}>
          <View
            style={[
              {
                borderRadius: 24,
                borderCurve: 'continuous',
                overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(0,0,0,0.28)',
              },
              gradientStyle(0),
            ]}>
            {/* Decorative orb */}
            <View
              style={{
                position: 'absolute',
                top: -50,
                right: -50,
                width: 180,
                height: 180,
                borderRadius: 90,
                backgroundColor: theme.accent,
                opacity: 0.10,
              }}
            />
            <View
              style={{
                position: 'absolute',
                bottom: -30,
                left: -30,
                width: 120,
                height: 120,
                borderRadius: 60,
                backgroundColor: '#fff',
                opacity: 0.04,
              }}
            />
            <View style={{ padding: 24, gap: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <View style={{ gap: 4 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.online }} />
                    <AppText style={{ color: 'rgba(255,255,255,0.60)', fontSize: 12, fontWeight: '600', letterSpacing: 1.2 }}>
                      TONIGHT · 7:30 PM
                    </AppText>
                  </View>
                  <AppText
                    style={{
                      color: '#FFFFFF',
                      fontSize: 28,
                      fontWeight: '800',
                      lineHeight: 32,
                    }}>
                    Portside Padel
                  </AppText>
                  <AppText style={{ color: 'rgba(255,255,255,0.50)', fontSize: 13 }}>
                    Court 3 · Dubai Marina
                  </AppText>
                </View>
                <Pill label="Need 1 more" tone="urgent" />
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ flexDirection: 'row' }}>
                  {players.slice(0, 3).map((p, i) => (
                    <View key={p.id} style={{ marginLeft: i > 0 ? -12 : 0, zIndex: 3 - i }}>
                      <AvatarBadge initials={p.initials} size={36} heroMode showOnline={i < 2} />
                    </View>
                  ))}
                </View>
                <AppText style={{ color: 'rgba(255,255,255,0.60)', fontSize: 13, flex: 1 }}>
                  3 of 4 confirmed
                </AppText>
                <AppText style={{ color: 'rgba(255,255,255,0.70)', fontSize: 12, fontWeight: '700' }}>
                  AED 55 / player
                </AppText>
              </View>

              <View style={{ flexDirection: 'row', gap: 10 }}>
                <ActionButton label="View booking" tone="inverse" />
                <ActionButton label="Invite player" tone="dark" />
              </View>
            </View>
          </View>
        </Pressable>
      </Reveal>

      {/* ── Quick actions ── */}
      <Reveal delay={80}>
        <View style={{ gap: 10, flexDirection: 'row', flexWrap: 'wrap' }}>
          {QUICK_ACTIONS.map((a) => (
            <Pressable
              key={a.label}
              style={({ pressed }) => ({
                opacity: pressed ? 0.85 : 1,
                flex: 1,
                minWidth: width < 480 ? '45%' : 120,
              })}>
              <View
                style={{
                  borderRadius: 20,
                  borderCurve: 'continuous',
                  padding: 18,
                  gap: 14,
                  minHeight: 120,
                  backgroundColor: a.color + '18',
                  borderWidth: 1.5,
                  borderColor: a.color + '28',
                  overflow: 'hidden',
                }}>
                <View
                  style={{
                    position: 'absolute',
                    top: -24,
                    right: -24,
                    width: 80,
                    height: 80,
                    borderRadius: 40,
                    backgroundColor: a.color,
                    opacity: 0.09,
                  }}
                />
                <AppText style={{ fontSize: 30, lineHeight: 36 }}>{a.icon}</AppText>
                <View style={{ gap: 2 }}>
                  <AppText variant="bodyStrong">{a.label}</AppText>
                  <AppText variant="caption" tone="muted">{a.sub}</AppText>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </Reveal>

      {/* ── Courts Near You carousel ── */}
      <Reveal delay={110}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText variant="title">Courts Near You</AppText>
            <Pressable>
              <AppText variant="caption" tone="accent">View all →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {featuredCourts.map((court, i) => (
                <Pressable key={court.id} style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}>
                  <View
                    style={{
                      width: 185,
                      borderRadius: 20,
                      borderCurve: 'continuous',
                      overflow: 'hidden',
                      borderWidth: 1,
                      borderColor: theme.border,
                      backgroundColor: theme.surface,
                      boxShadow: theme.shadow,
                    }}>
                    <View
                      style={[
                        { height: 115, justifyContent: 'space-between', padding: 12, flexDirection: 'row', alignItems: 'flex-start' },
                        gradientStyle(i),
                      ]}>
                      {i === 0 && <Pill label="Hot now" tone="urgent" />}
                      <View style={{ marginLeft: 'auto' as any, alignItems: 'flex-end', gap: 4 }}>
                        <AppText style={{ color: '#fff', fontWeight: '800', fontSize: 14 }}>{court.price}</AppText>
                      </View>
                    </View>
                    <View style={{ padding: 12, gap: 6 }}>
                      <AppText variant="bodyStrong" style={{ fontSize: 14 }}>{court.name}</AppText>
                      <AppText variant="caption" tone="muted">{court.area}</AppText>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.online }} />
                        <AppText variant="caption" tone="muted" style={{ fontSize: 11 }}>{court.openSlots}</AppText>
                      </View>
                      <ActionButton label="Book now" tone="primary" compact />
                    </View>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Open Matches feed ── */}
      <Reveal delay={140}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText variant="title">Open Matches</AppText>
            <Pill label="8 live" tone="urgent" />
          </View>
          <View style={{ gap: 10 }}>
            {players.slice(0, 3).map((player) => {
              const sportColor = SportColors[player.sport]?.pill ?? theme.accent;
              const isOnline =
                player.arrivalStatus.includes('now') ||
                player.arrivalStatus.includes('Reached') ||
                player.arrivalStatus.includes('Warm-up');
              return (
                <Pressable
                  key={player.id}
                  style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}>
                  <View
                    style={{
                      borderRadius: 16,
                      borderCurve: 'continuous',
                      overflow: 'hidden',
                      borderWidth: 1,
                      borderColor: theme.border,
                      backgroundColor: theme.surface,
                      flexDirection: 'row',
                      boxShadow: theme.shadow,
                    }}>
                    <View style={{ width: 4, backgroundColor: sportColor }} />
                    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
                      <AvatarBadge initials={player.initials} size={46} showOnline={isOnline} />
                      <View style={{ flex: 1, gap: 3 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                          <AppText variant="bodyStrong">{player.name}</AppText>
                          <SportBadge sport={player.sport} small />
                        </View>
                        <AppText variant="caption" tone="muted">
                          {player.availability} · {player.zone}
                        </AppText>
                      </View>
                      <View style={{ alignItems: 'flex-end', gap: 6 }}>
                        <AppText style={{ color: theme.gold, fontWeight: '700', fontSize: 12 }}>
                          ★ {player.rating}
                        </AppText>
                        <ActionButton label="Join" tone="primary" compact />
                      </View>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
          <ActionButton label="See all 8 matches →" tone="secondary" fullWidth />
        </View>
      </Reveal>

      {/* ── Tournaments horizontal scroll ── */}
      <Reveal delay={170}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText variant="title">Tournaments</AppText>
            <Pressable>
              <AppText variant="caption" tone="accent">View all →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {tournaments.map((event, i) => (
                <Pressable key={event.id} style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}>
                  <View
                    style={[
                      {
                        width: 240,
                        borderRadius: 20,
                        borderCurve: 'continuous',
                        overflow: 'hidden',
                        boxShadow: theme.shadow,
                      },
                      gradientStyle(i + 1),
                    ]}>
                    <View style={{ padding: 20, gap: 12 }}>
                      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                        <SportBadge sport={event.sport as 'Padel' | 'Tennis'} small />
                        <Pill label={event.fee} tone="gold" />
                      </View>
                      <View style={{ gap: 4 }}>
                        <AppText style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 16, lineHeight: 20 }}>
                          {event.title}
                        </AppText>
                        <AppText style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>
                          {event.host}
                        </AppText>
                        <AppText style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>
                          {event.date}
                        </AppText>
                      </View>
                      <ActionButton label="Register & pay" tone="inverse" />
                    </View>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Coaches horizontal scroll ── */}
      <Reveal delay={200}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText variant="title">Top Coaches</AppText>
            <Pressable>
              <AppText variant="caption" tone="accent">View all →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {coaches.map((coach) => (
                <Pressable key={coach.id} style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}>
                  <View
                    style={{
                      width: 200,
                      borderRadius: 20,
                      borderCurve: 'continuous',
                      borderWidth: 1,
                      borderColor: theme.border,
                      backgroundColor: theme.surface,
                      padding: 18,
                      gap: 12,
                      boxShadow: theme.shadow,
                    }}>
                    <AvatarBadge initials={coach.initials} size={52} showOnline />
                    <View style={{ gap: 4 }}>
                      <AppText variant="bodyStrong">{coach.name}</AppText>
                      <AppText variant="caption" tone="muted" style={{ lineHeight: 18 }}>
                        {coach.specialty}
                      </AppText>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                      <AppText variant="caption" tone="accent" style={{ fontWeight: '700' }}>
                        {coach.price}
                      </AppText>
                    </View>
                    <ActionButton label="Book session" tone="primary" compact />
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Reveal>

    </ScreenShell>
  );
}
