import { Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SportBadge } from '@/components/sportmate/sport-badge';
import {
  ActionTileGradients,
  CourtGradients,
  HeroGradient,
  SportColors,
  useSportmateTheme,
} from '@/constants/sportmate-theme';
import { useSportmateStore } from '@/store/sportmate-store';

// ─── helpers ──────────────────────────────────────────────────────────────────
const isWeb = typeof (globalThis as any).document !== 'undefined';

const heroStyle: object = Platform.select({
  web:     { backgroundImage: HeroGradient.web },
  default: { backgroundColor: HeroGradient.solid },
}) as object;

const courtGrad = (i: number): object =>
  Platform.select({
    web:     { backgroundImage: CourtGradients[i % CourtGradients.length]!.web },
    default: { backgroundColor: CourtGradients[i % CourtGradients.length]!.solid },
  }) as object;

const tileGrad = (key: keyof typeof ActionTileGradients): object =>
  Platform.select({
    web:     { backgroundImage: ActionTileGradients[key].web },
    default: { backgroundColor: ActionTileGradients[key].solid },
  }) as object;

const QUICK_ACTIONS = [
  { key: 'court' as const, icon: '🎾', label: 'Book Court',  sub: '4 open tonight' },
  { key: 'match' as const, icon: '🏓', label: 'Join Match',  sub: '8 games live'   },
  { key: 'coach' as const, icon: '🏆', label: 'Get Coach',   sub: 'Today 6:15 PM'  },
  { key: 'gear'  as const, icon: '🛍️', label: 'Gear Market', sub: '12 near you'    },
] as const;

// ─── screen ───────────────────────────────────────────────────────────────────
export function HomeScreen() {
  const theme = useSportmateTheme();
  const coaches = useSportmateStore((state) => state.coaches);
  const featuredCourts = useSportmateStore((state) => state.featuredCourts);
  const players = useSportmateStore((state) => state.players);
  const tournaments = useSportmateStore((state) => state.tournaments);
  const { width } = useWindowDimensions();
  const pad = width >= 1024 ? 32 : width >= 768 ? 24 : 16;

  return (
    <ScreenShell>

      {/* ── Active Now — sport-coloured story rings ── */}
      <Reveal delay={15}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <AppText style={{ fontSize: 20, fontWeight: '900', color: theme.ink, letterSpacing: -0.5 }}>
                Active Now
              </AppText>
              <View style={{
                width: 8, height: 8, borderRadius: 4,
                backgroundColor: theme.online,
                ...(isWeb ? { boxShadow: `0 0 8px ${theme.online}` } : {}),
              }} />
            </View>
            <Pressable>
              <AppText style={{ fontSize: 13, color: theme.accent, fontWeight: '800' }}>See all →</AppText>
            </Pressable>
          </View>

          <View style={{ marginHorizontal: -pad }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: pad, gap: 18 }}>
              {players.map((p) => {
                const isOnline = p.arrivalStatus.includes('now') ||
                  p.arrivalStatus.includes('Reached') || p.arrivalStatus.includes('Warm-up');
                const sportColor = SportColors[p.sport]?.pill ?? theme.accent;
                return (
                  <Pressable key={p.id}
                    style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1, alignItems: 'center', gap: 7, width: 64 })}>
                    <View style={{
                      borderRadius: 36, padding: 2.5,
                      borderWidth: 2.5,
                      borderColor: isOnline ? sportColor : 'rgba(255,255,255,0.08)',
                      ...(isWeb && isOnline ? { boxShadow: `0 0 12px ${sportColor}70` } : {}),
                    }}>
                      <AvatarBadge initials={p.initials} size={50} />
                    </View>
                    <AppText style={{ fontSize: 11, fontWeight: '600', color: theme.muted, textAlign: 'center' }}
                      numberOfLines={1}>
                      {p.name.split(' ')[0]}
                    </AppText>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Tonight's booking — aurora hero ── */}
      <Reveal delay={40}>
        <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.95 : 1 })}>
          <View style={[{
            borderRadius: 26, borderCurve: 'continuous', overflow: 'hidden',
            ...(isWeb ? { boxShadow: '0 12px 48px rgba(91,33,182,0.45)' } : {}),
          }, heroStyle]}>
            {/* Aurora orbs */}
            <View style={{
              position: 'absolute', top: -70, right: -70,
              width: 220, height: 220, borderRadius: 110,
              backgroundColor: theme.accent, opacity: 0.07,
            }} />
            <View style={{
              position: 'absolute', top: -30, right: 60,
              width: 140, height: 140, borderRadius: 70,
              backgroundColor: '#00E5FF', opacity: 0.06,
            }} />
            <View style={{
              position: 'absolute', bottom: -50, left: -40,
              width: 180, height: 180, borderRadius: 90,
              backgroundColor: '#FF4D8C', opacity: 0.08,
            }} />

            <View style={{ padding: 24, gap: 20 }}>
              {/* Top row */}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ gap: 6 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                    <View style={{
                      width: 8, height: 8, borderRadius: 4, backgroundColor: theme.online,
                      ...(isWeb ? { boxShadow: `0 0 8px ${theme.online}` } : {}),
                    }} />
                    <AppText style={{ fontSize: 11, fontWeight: '800', color: theme.online, letterSpacing: 1.5 }}>
                      TONIGHT · 7:30 PM
                    </AppText>
                  </View>
                  <AppText style={{
                    fontSize: 34, fontWeight: '900', color: '#FFFFFF',
                    lineHeight: 38, letterSpacing: -0.8,
                  }}>
                    Portside Padel
                  </AppText>
                  <AppText style={{ fontSize: 13, color: 'rgba(255,255,255,0.42)' }}>
                    Court 3 · Dubai Marina
                  </AppText>
                </View>
                <View style={{
                  backgroundColor: theme.urgent, borderRadius: 12,
                  paddingHorizontal: 12, paddingVertical: 7,
                  ...(isWeb ? { boxShadow: '0 4px 16px rgba(255,64,96,0.40)' } : {}),
                }}>
                  <AppText style={{ fontSize: 11, fontWeight: '900', color: '#FFFFFF', letterSpacing: 0.5 }}>
                    NEED 1 MORE
                  </AppText>
                </View>
              </View>

              {/* Players */}
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                <View style={{ flexDirection: 'row' }}>
                  {players.slice(0, 3).map((p, i) => (
                    <View key={p.id} style={{ marginLeft: i > 0 ? -12 : 0, zIndex: 3 - i }}>
                      <AvatarBadge initials={p.initials} size={34} heroMode showOnline={i < 2} />
                    </View>
                  ))}
                </View>
                <AppText style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', flex: 1 }}>
                  3 of 4 confirmed
                </AppText>
                <View style={{
                  backgroundColor: 'rgba(200,255,87,0.15)',
                  borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5,
                  borderWidth: 1, borderColor: 'rgba(200,255,87,0.25)',
                }}>
                  <AppText style={{ color: theme.accent, fontWeight: '900', fontSize: 13 }}>
                    AED 55 / player
                  </AppText>
                </View>
              </View>

              {/* CTA row */}
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1, flex: 1 })}>
                  <View style={{
                    height: 48, borderRadius: 14, backgroundColor: theme.accent,
                    alignItems: 'center', justifyContent: 'center',
                    ...(isWeb ? { boxShadow: theme.glow } : {}),
                  }}>
                    <AppText style={{ fontSize: 13, fontWeight: '900', color: theme.accentOnDark, letterSpacing: 0.5 }}>
                      VIEW BOOKING
                    </AppText>
                  </View>
                </Pressable>
                <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
                  <View style={{
                    height: 48, paddingHorizontal: 22, borderRadius: 14,
                    backgroundColor: 'rgba(255,255,255,0.10)',
                    borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <AppText style={{ fontSize: 13, fontWeight: '700', color: '#FFFFFF', letterSpacing: 0.3 }}>
                      INVITE
                    </AppText>
                  </View>
                </Pressable>
              </View>
            </View>
          </View>
        </Pressable>
      </Reveal>

      {/* ── Quick actions — diagonal gradient tiles ── */}
      <Reveal delay={65}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {QUICK_ACTIONS.map((a) => {
            const g = ActionTileGradients[a.key];
            return (
              <Pressable key={a.key}
                style={({ pressed }) => ({
                  opacity: pressed ? 0.82 : 1,
                  flex: 1, minWidth: width < 420 ? '45%' : 130,
                })}>
                <View style={[{
                  borderRadius: 22, borderCurve: 'continuous',
                  padding: 18, gap: 14, minHeight: 118, overflow: 'hidden',
                }, tileGrad(a.key)]}>
                  {/* Shine top-right */}
                  <View style={{
                    position: 'absolute', top: -24, right: -24,
                    width: 80, height: 80, borderRadius: 40,
                    backgroundColor: '#FFFFFF', opacity: 0.14,
                  }} />
                  <AppText style={{ fontSize: 32, lineHeight: 38 }}>{a.icon}</AppText>
                  <View style={{ gap: 3 }}>
                    <AppText style={{ fontSize: 15, fontWeight: '900', color: g.text, letterSpacing: -0.2 }}>
                      {a.label}
                    </AppText>
                    <AppText style={{ fontSize: 12, color: g.text, opacity: 0.65, fontWeight: '600' }}>
                      {a.sub}
                    </AppText>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>
      </Reveal>

      {/* ── Courts Near You ── */}
      <Reveal delay={88}>
        <SectionHeader title="Courts Near You" linkText="View all →" />
        <View style={{ marginHorizontal: -pad, marginTop: 14 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: pad, gap: 12 }}>
            {featuredCourts.map((court, i) => (
              <Pressable key={court.id} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                <View style={{
                  width: 192, borderRadius: 22, overflow: 'hidden',
                  borderWidth: i === 0 ? 1.5 : 1,
                  borderColor: i === 0 ? theme.accent + '60' : theme.border,
                  backgroundColor: theme.surface,
                  ...(isWeb ? { boxShadow: i === 0 ? theme.glow : theme.shadow } : {}),
                }}>
                  <View style={[{ height: 120, justifyContent: 'space-between', padding: 12 }, courtGrad(i)]}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      {i === 0
                        ? <View style={{
                            backgroundColor: theme.urgent, borderRadius: 8,
                            paddingHorizontal: 8, paddingVertical: 4,
                          }}>
                            <AppText style={{ color: '#FFF', fontWeight: '900', fontSize: 10, letterSpacing: 0.5 }}>HOT NOW</AppText>
                          </View>
                        : <View />}
                      <View style={{
                        backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 8,
                        paddingHorizontal: 8, paddingVertical: 4,
                      }}>
                        <AppText style={{ color: '#FFF', fontWeight: '900', fontSize: 13 }}>{court.price}</AppText>
                      </View>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                      <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.online }} />
                      <AppText style={{ color: 'rgba(255,255,255,0.80)', fontSize: 11, fontWeight: '700' }}>
                        {court.openSlots}
                      </AppText>
                    </View>
                  </View>
                  <View style={{ padding: 14, gap: 7 }}>
                    <AppText style={{ fontSize: 14, fontWeight: '900', color: theme.ink, letterSpacing: -0.3 }}>
                      {court.name}
                    </AppText>
                    <AppText style={{ fontSize: 12, color: theme.muted }}>{court.area}</AppText>
                    <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                      <View style={{
                        height: 34, borderRadius: 10, backgroundColor: theme.accent,
                        alignItems: 'center', justifyContent: 'center',
                        ...(isWeb ? { boxShadow: theme.glow } : {}),
                      }}>
                        <AppText style={{ fontSize: 11, fontWeight: '900', color: theme.accentOnDark, letterSpacing: 0.6 }}>
                          BOOK NOW
                        </AppText>
                      </View>
                    </Pressable>
                  </View>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Reveal>

      {/* ── Open Matches ── */}
      <Reveal delay={110}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <AppText style={{ fontSize: 20, fontWeight: '900', color: theme.ink, letterSpacing: -0.5 }}>
            Open Matches
          </AppText>
          <View style={{
            backgroundColor: theme.urgent, borderRadius: 20,
            paddingHorizontal: 10, paddingVertical: 4,
            ...(isWeb ? { boxShadow: '0 4px 16px rgba(255,64,96,0.35)' } : {}),
          }}>
            <AppText style={{ fontSize: 11, fontWeight: '900', color: '#FFF', letterSpacing: 0.6 }}>
              ⚡ 8 LIVE
            </AppText>
          </View>
        </View>

        <View style={{ gap: 10, marginTop: 14 }}>
          {players.slice(0, 3).map((player) => {
            const sportColor = SportColors[player.sport]?.pill ?? theme.accent;
            const isOnline = player.arrivalStatus.includes('now') ||
              player.arrivalStatus.includes('Reached') || player.arrivalStatus.includes('Warm-up');
            return (
              <Pressable key={player.id} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                <View style={{
                  borderRadius: 18, overflow: 'hidden',
                  borderWidth: 1, borderColor: theme.border,
                  backgroundColor: theme.surface, flexDirection: 'row',
                  ...(isWeb ? { boxShadow: theme.shadow } : {}),
                }}>
                  {/* Sport accent bar */}
                  <View style={{
                    width: 4,
                    ...(isWeb
                      ? { backgroundImage: `linear-gradient(to bottom, ${sportColor}, ${sportColor}88)` }
                      : { backgroundColor: sportColor }),
                  }} />
                  <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
                    <AvatarBadge initials={player.initials} size={48} showOnline={isOnline} />
                    <View style={{ flex: 1, gap: 4 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <AppText style={{ fontSize: 15, fontWeight: '900', color: theme.ink }}>{player.name}</AppText>
                        <SportBadge sport={player.sport} small />
                      </View>
                      <AppText style={{ fontSize: 12, color: theme.muted }}>
                        {player.availability} · {player.zone}
                      </AppText>
                    </View>
                    <View style={{ alignItems: 'flex-end', gap: 8 }}>
                      <AppText style={{ color: theme.gold, fontWeight: '900', fontSize: 13 }}>
                        ★ {player.rating}
                      </AppText>
                      <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                        <View style={{
                          height: 32, paddingHorizontal: 16, borderRadius: 10,
                          backgroundColor: theme.accent,
                          alignItems: 'center', justifyContent: 'center',
                          ...(isWeb ? { boxShadow: theme.glow } : {}),
                        }}>
                          <AppText style={{ fontSize: 11, fontWeight: '900', color: theme.accentOnDark, letterSpacing: 0.6 }}>
                            JOIN
                          </AppText>
                        </View>
                      </Pressable>
                    </View>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>

        <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1, marginTop: 4 })}>
          <View style={{
            height: 50, borderRadius: 16,
            borderWidth: 1.5, borderColor: theme.accent + '60',
            backgroundColor: theme.accentSurface,
            alignItems: 'center', justifyContent: 'center',
          }}>
            <AppText style={{ fontSize: 13, fontWeight: '900', color: theme.accent, letterSpacing: 0.4 }}>
              SEE ALL 8 MATCHES →
            </AppText>
          </View>
        </Pressable>
      </Reveal>

      {/* ── Tournaments carousel ── */}
      <Reveal delay={132}>
        <SectionHeader title="Tournaments" linkText="View all →" />
        <View style={{ marginHorizontal: -pad, marginTop: 14 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: pad, gap: 12 }}>
            {tournaments.map((event, i) => (
              <Pressable key={event.id} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                <View style={[{
                  width: 255, borderRadius: 24, overflow: 'hidden',
                  ...(isWeb ? { boxShadow: '0 8px 32px rgba(0,0,0,0.50)' } : {}),
                }, courtGrad(i + 1)]}>
                  <View style={{
                    position: 'absolute', top: -50, right: -50,
                    width: 160, height: 160, borderRadius: 80,
                    backgroundColor: i === 0 ? '#FF4D8C' : '#00E5FF', opacity: 0.14,
                  }} />
                  <View style={{ padding: 22, gap: 16 }}>
                    <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                      <SportBadge sport={event.sport as 'Padel' | 'Tennis'} small />
                      <View style={{
                        backgroundColor: theme.gold, borderRadius: 8,
                        paddingHorizontal: 8, paddingVertical: 3,
                      }}>
                        <AppText style={{ color: '#0C0A1E', fontWeight: '900', fontSize: 11 }}>{event.fee}</AppText>
                      </View>
                    </View>
                    <View style={{ gap: 5 }}>
                      <AppText style={{
                        fontSize: 20, fontWeight: '900', color: '#FFFFFF',
                        lineHeight: 24, letterSpacing: -0.5,
                      }}>
                        {event.title}
                      </AppText>
                      <AppText style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{event.host}</AppText>
                      <AppText style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>{event.date}</AppText>
                    </View>
                    <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
                      <View style={{
                        height: 42, borderRadius: 12, backgroundColor: theme.accent,
                        alignItems: 'center', justifyContent: 'center',
                        ...(isWeb ? { boxShadow: theme.glow } : {}),
                      }}>
                        <AppText style={{ fontSize: 12, fontWeight: '900', color: theme.accentOnDark, letterSpacing: 0.6 }}>
                          REGISTER & PAY
                        </AppText>
                      </View>
                    </Pressable>
                  </View>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Reveal>

      {/* ── Top Coaches carousel ── */}
      <Reveal delay={155}>
        <SectionHeader title="Top Coaches" linkText="View all →" />
        <View style={{ marginHorizontal: -pad, marginTop: 14 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: pad, gap: 12 }}>
            {coaches.map((coach, i) => {
              const bannerColor = i === 0 ? '#FF4D8C' : '#FFB800';
              return (
                <Pressable key={coach.id} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                  <View style={{
                    width: 200, borderRadius: 22, overflow: 'hidden',
                    borderWidth: 1, borderColor: theme.border,
                    backgroundColor: theme.surface,
                    ...(isWeb ? { boxShadow: theme.shadow } : {}),
                  }}>
                    <View style={{
                      height: 76, alignItems: 'center', justifyContent: 'center',
                      backgroundColor: bannerColor + '22',
                      borderBottomWidth: 1, borderBottomColor: bannerColor + '20',
                    }}>
                      <AvatarBadge initials={coach.initials} size={52} showOnline />
                    </View>
                    <View style={{ padding: 14, gap: 10 }}>
                      <View style={{ gap: 3 }}>
                        <AppText style={{ fontSize: 14, fontWeight: '900', color: theme.ink }}>{coach.name}</AppText>
                        <AppText style={{ fontSize: 12, color: theme.muted, lineHeight: 17 }}>{coach.specialty}</AppText>
                      </View>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <AppText style={{ color: theme.accent, fontWeight: '900', fontSize: 13 }}>{coach.price}</AppText>
                        <AppText style={{ fontSize: 11, color: theme.muted }}>{coach.nextSlot}</AppText>
                      </View>
                      <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                        <View style={{
                          height: 36, borderRadius: 10, backgroundColor: theme.accent,
                          alignItems: 'center', justifyContent: 'center',
                          ...(isWeb ? { boxShadow: theme.glow } : {}),
                        }}>
                          <AppText style={{ fontSize: 11, fontWeight: '900', color: theme.accentOnDark, letterSpacing: 0.6 }}>
                            BOOK SESSION
                          </AppText>
                        </View>
                      </Pressable>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </Reveal>

    </ScreenShell>
  );
}

// ─── Shared section header ────────────────────────────────────────────────────
function SectionHeader({ title, linkText }: { title: string; linkText?: string }) {
  const theme = useSportmateTheme();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View style={{ width: 3, height: 20, borderRadius: 2, backgroundColor: theme.accent }} />
        <AppText style={{ fontSize: 20, fontWeight: '900', color: theme.ink, letterSpacing: -0.5 }}>
          {title}
        </AppText>
      </View>
      {linkText && (
        <Pressable>
          <AppText style={{ fontSize: 13, color: theme.accent, fontWeight: '800' }}>{linkText}</AppText>
        </Pressable>
      )}
    </View>
  );
}
