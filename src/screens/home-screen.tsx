import { Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { CourtGradients, HeroGradient, SportColors, useSportmateTheme } from '@/constants/sportmate-theme';
import { coaches, featuredCourts, players, tournaments } from '@/data/mock-data';

const gradientStyle = (i: number): object =>
  Platform.select({
    web: { backgroundImage: CourtGradients[i % CourtGradients.length]!.web },
    default: { backgroundColor: CourtGradients[i % CourtGradients.length]!.solid },
  }) as object;

const heroStyle: object = Platform.select({
  web: { backgroundImage: HeroGradient.web },
  default: { backgroundColor: HeroGradient.solid },
}) as object;

// Fully-filled bold action tiles — inspired by Playtomic's action grid
const QUICK_ACTIONS = [
  { icon: '🎾', label: 'Book Court',  sub: '4 open tonight',    bg: '#FF3D71', textColor: '#FFFFFF' },
  { icon: '🏓', label: 'Join Match',  sub: '8 games live',      bg: '#00CFFF', textColor: '#080A12' },
  { icon: '🏆', label: 'Get Coach',   sub: 'Today 6:15 PM',     bg: '#C9FF47', textColor: '#080A12' },
  { icon: '🛍️', label: 'Gear Market', sub: '12 items near you', bg: '#FFB600', textColor: '#080A12' },
] as const;

export function HomeScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const edgePad = width >= 1024 ? 32 : width >= 768 ? 24 : 16;

  return (
    <ScreenShell>

      {/* ── Active Now — stories ── */}
      <Reveal delay={20}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
              Active Now
            </AppText>
            <Pressable>
              <AppText style={{ fontSize: 13, color: theme.accent, fontWeight: '700' }}>See all →</AppText>
            </Pressable>
          </View>

          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 16 }}>
              {players.map((p) => {
                const isOnline = p.arrivalStatus.includes('now') ||
                  p.arrivalStatus.includes('Reached') || p.arrivalStatus.includes('Warm-up');
                const sportColor = SportColors[p.sport]?.pill ?? theme.accent;
                return (
                  <Pressable key={p.id}
                    style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1, alignItems: 'center', gap: 7, width: 62 })}>
                    <View style={{
                      borderRadius: 34, padding: 3,
                      borderWidth: 2.5,
                      borderColor: isOnline ? sportColor : 'rgba(255,255,255,0.12)',
                    }}>
                      <AvatarBadge initials={p.initials} size={48} />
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

      {/* ── Tonight's booking hero ── */}
      <Reveal delay={45}>
        <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.94 : 1 })}>
          <View style={[{ borderRadius: 24, borderCurve: 'continuous', overflow: 'hidden' }, heroStyle]}>
            {/* glow orb */}
            <View style={{
              position: 'absolute', top: -80, right: -80,
              width: 240, height: 240, borderRadius: 120,
              backgroundColor: theme.accent, opacity: 0.06,
            }} />
            <View style={{
              position: 'absolute', bottom: -40, left: -40,
              width: 160, height: 160, borderRadius: 80,
              backgroundColor: '#FF3D71', opacity: 0.07,
            }} />

            <View style={{ padding: 24, gap: 18 }}>
              {/* top row */}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ gap: 6 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                    <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: theme.online }} />
                    <AppText style={{ fontSize: 11, fontWeight: '700', color: theme.online, letterSpacing: 1.4 }}>
                      TONIGHT · 7:30 PM
                    </AppText>
                  </View>
                  <AppText style={{ fontSize: 32, fontWeight: '900', color: '#FFFFFF', lineHeight: 36, letterSpacing: -0.5 }}>
                    Portside Padel
                  </AppText>
                  <AppText style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>
                    Court 3 · Dubai Marina
                  </AppText>
                </View>
                <View style={{
                  backgroundColor: theme.urgent, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 6,
                }}>
                  <AppText style={{ fontSize: 11, fontWeight: '800', color: '#FFFFFF', letterSpacing: 0.5 }}>
                    NEED 1 MORE
                  </AppText>
                </View>
              </View>

              {/* players row */}
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{ flexDirection: 'row' }}>
                  {players.slice(0, 3).map((p, i) => (
                    <View key={p.id} style={{ marginLeft: i > 0 ? -12 : 0, zIndex: 3 - i }}>
                      <AvatarBadge initials={p.initials} size={34} heroMode showOnline={i < 2} />
                    </View>
                  ))}
                </View>
                <AppText style={{ fontSize: 13, color: 'rgba(255,255,255,0.50)', flex: 1 }}>
                  3 of 4 confirmed
                </AppText>
                <View style={{
                  backgroundColor: 'rgba(201,255,71,0.15)', borderRadius: 8,
                  paddingHorizontal: 10, paddingVertical: 4,
                }}>
                  <AppText style={{ color: theme.accent, fontWeight: '800', fontSize: 13 }}>
                    AED 55 / player
                  </AppText>
                </View>
              </View>

              {/* actions */}
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1, flex: 1 })}>
                  <View style={{
                    height: 46, borderRadius: 12, backgroundColor: theme.accent,
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <AppText style={{ fontSize: 13, fontWeight: '800', color: theme.accentOnDark, letterSpacing: 0.3 }}>
                      VIEW BOOKING
                    </AppText>
                  </View>
                </Pressable>
                <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
                  <View style={{
                    height: 46, borderRadius: 12, paddingHorizontal: 20,
                    backgroundColor: 'rgba(255,255,255,0.10)',
                    borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)',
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

      {/* ── Quick actions — bold filled tiles ── */}
      <Reveal delay={70}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {QUICK_ACTIONS.map((a) => (
            <Pressable key={a.label}
              style={({ pressed }) => ({
                opacity: pressed ? 0.82 : 1,
                flex: 1, minWidth: width < 420 ? '44%' : 130,
              })}>
              <View style={{
                borderRadius: 20, borderCurve: 'continuous',
                padding: 18, gap: 12, minHeight: 115,
                backgroundColor: a.bg, overflow: 'hidden',
              }}>
                <View style={{
                  position: 'absolute', top: -16, right: -16,
                  width: 72, height: 72, borderRadius: 36,
                  backgroundColor: '#FFFFFF', opacity: 0.10,
                }} />
                <AppText style={{ fontSize: 32, lineHeight: 38 }}>{a.icon}</AppText>
                <View style={{ gap: 2 }}>
                  <AppText style={{ fontSize: 15, fontWeight: '800', color: a.textColor, letterSpacing: -0.2 }}>
                    {a.label}
                  </AppText>
                  <AppText style={{ fontSize: 12, color: a.textColor, opacity: 0.70 }}>
                    {a.sub}
                  </AppText>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </Reveal>

      {/* ── Courts Near You carousel ── */}
      <Reveal delay={95}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
              Courts Near You
            </AppText>
            <Pressable>
              <AppText style={{ fontSize: 13, color: theme.accent, fontWeight: '700' }}>View all →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {featuredCourts.map((court, i) => (
                <Pressable key={court.id} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                  <View style={{
                    width: 190, borderRadius: 20, borderCurve: 'continuous', overflow: 'hidden',
                    borderWidth: 1, borderColor: theme.border, backgroundColor: theme.surface,
                    boxShadow: theme.shadow,
                  }}>
                    <View style={[{ height: 120, justifyContent: 'space-between', padding: 12 }, gradientStyle(i)]}>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        {i === 0
                          ? <View style={{ backgroundColor: theme.urgent, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 }}>
                              <AppText style={{ color: '#FFF', fontWeight: '800', fontSize: 10, letterSpacing: 0.5 }}>HOT NOW</AppText>
                            </View>
                          : <View />}
                        <View style={{ backgroundColor: 'rgba(0,0,0,0.40)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 }}>
                          <AppText style={{ color: '#FFF', fontWeight: '800', fontSize: 12 }}>{court.price}</AppText>
                        </View>
                      </View>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                        <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.online }} />
                        <AppText style={{ color: 'rgba(255,255,255,0.75)', fontSize: 11, fontWeight: '600' }}>
                          {court.openSlots}
                        </AppText>
                      </View>
                    </View>
                    <View style={{ padding: 12, gap: 6 }}>
                      <AppText style={{ fontSize: 14, fontWeight: '800', color: theme.ink, letterSpacing: -0.2 }}>
                        {court.name}
                      </AppText>
                      <AppText style={{ fontSize: 12, color: theme.muted }}>{court.area}</AppText>
                      <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                        <View style={{
                          height: 34, borderRadius: 10, backgroundColor: theme.accent,
                          alignItems: 'center', justifyContent: 'center',
                        }}>
                          <AppText style={{ fontSize: 11, fontWeight: '800', color: theme.accentOnDark, letterSpacing: 0.5 }}>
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
        </View>
      </Reveal>

      {/* ── Open Matches feed ── */}
      <Reveal delay={120}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
              Open Matches
            </AppText>
            <View style={{
              backgroundColor: theme.urgent, borderRadius: 20,
              paddingHorizontal: 10, paddingVertical: 4,
            }}>
              <AppText style={{ fontSize: 11, fontWeight: '800', color: '#FFF', letterSpacing: 0.5 }}>
                8 LIVE
              </AppText>
            </View>
          </View>

          <View style={{ gap: 10 }}>
            {players.slice(0, 3).map((player) => {
              const sportColor = SportColors[player.sport]?.pill ?? theme.accent;
              const isOnline = player.arrivalStatus.includes('now') ||
                player.arrivalStatus.includes('Reached') || player.arrivalStatus.includes('Warm-up');
              return (
                <Pressable key={player.id} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                  <View style={{
                    borderRadius: 16, overflow: 'hidden',
                    borderWidth: 1, borderColor: theme.border,
                    backgroundColor: theme.surface, flexDirection: 'row',
                    boxShadow: theme.shadow,
                  }}>
                    <View style={{ width: 4, backgroundColor: sportColor }} />
                    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
                      <AvatarBadge initials={player.initials} size={46} showOnline={isOnline} />
                      <View style={{ flex: 1, gap: 3 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                          <AppText style={{ fontSize: 15, fontWeight: '800', color: theme.ink }}>{player.name}</AppText>
                          <SportBadge sport={player.sport} small />
                        </View>
                        <AppText style={{ fontSize: 12, color: theme.muted }}>
                          {player.availability} · {player.zone}
                        </AppText>
                      </View>
                      <View style={{ alignItems: 'flex-end', gap: 8 }}>
                        <AppText style={{ color: theme.gold, fontWeight: '800', fontSize: 13 }}>
                          ★ {player.rating}
                        </AppText>
                        <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                          <View style={{
                            height: 32, paddingHorizontal: 14, borderRadius: 8,
                            backgroundColor: theme.accent, alignItems: 'center', justifyContent: 'center',
                          }}>
                            <AppText style={{ fontSize: 11, fontWeight: '800', color: theme.accentOnDark, letterSpacing: 0.5 }}>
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
          <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
            <View style={{
              height: 48, borderRadius: 14,
              borderWidth: 1.5, borderColor: theme.accent,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <AppText style={{ fontSize: 13, fontWeight: '800', color: theme.accent, letterSpacing: 0.3 }}>
                SEE ALL 8 MATCHES →
              </AppText>
            </View>
          </Pressable>
        </View>
      </Reveal>

      {/* ── Tournaments carousel ── */}
      <Reveal delay={145}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
              Tournaments
            </AppText>
            <Pressable>
              <AppText style={{ fontSize: 13, color: theme.accent, fontWeight: '700' }}>View all →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {tournaments.map((event, i) => (
                <Pressable key={event.id} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                  <View style={[{ width: 250, borderRadius: 22, overflow: 'hidden' }, gradientStyle(i + 1)]}>
                    <View style={{
                      position: 'absolute', top: -40, right: -40,
                      width: 140, height: 140, borderRadius: 70,
                      backgroundColor: i === 0 ? '#FF3D71' : '#00CFFF', opacity: 0.12,
                    }} />
                    <View style={{ padding: 22, gap: 14 }}>
                      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                        <SportBadge sport={event.sport as 'Padel' | 'Tennis'} small />
                        <View style={{
                          backgroundColor: theme.gold, borderRadius: 8,
                          paddingHorizontal: 8, paddingVertical: 3,
                        }}>
                          <AppText style={{ color: '#080A12', fontWeight: '800', fontSize: 11 }}>{event.fee}</AppText>
                        </View>
                      </View>
                      <View style={{ gap: 4 }}>
                        <AppText style={{ fontSize: 18, fontWeight: '900', color: '#FFFFFF', lineHeight: 22, letterSpacing: -0.3 }}>
                          {event.title}
                        </AppText>
                        <AppText style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{event.host}</AppText>
                        <AppText style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{event.date}</AppText>
                      </View>
                      <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
                        <View style={{
                          height: 40, borderRadius: 10,
                          backgroundColor: theme.accent,
                          alignItems: 'center', justifyContent: 'center',
                        }}>
                          <AppText style={{ fontSize: 12, fontWeight: '800', color: theme.accentOnDark, letterSpacing: 0.5 }}>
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
        </View>
      </Reveal>

      {/* ── Top Coaches carousel ── */}
      <Reveal delay={170}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
              Top Coaches
            </AppText>
            <Pressable>
              <AppText style={{ fontSize: 13, color: theme.accent, fontWeight: '700' }}>View all →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {coaches.map((coach, i) => (
                <Pressable key={coach.id} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                  <View style={{
                    width: 195, borderRadius: 20, overflow: 'hidden',
                    borderWidth: 1, borderColor: theme.border,
                    backgroundColor: theme.surface, boxShadow: theme.shadow,
                  }}>
                    <View style={{
                      height: 72, alignItems: 'center', justifyContent: 'center',
                      backgroundColor: i === 0 ? 'rgba(255,61,113,0.18)' : 'rgba(255,182,0,0.18)',
                    }}>
                      <AvatarBadge initials={coach.initials} size={50} showOnline />
                    </View>
                    <View style={{ padding: 14, gap: 10 }}>
                      <View style={{ gap: 3 }}>
                        <AppText style={{ fontSize: 14, fontWeight: '800', color: theme.ink }}>{coach.name}</AppText>
                        <AppText style={{ fontSize: 12, color: theme.muted, lineHeight: 17 }}>{coach.specialty}</AppText>
                      </View>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <AppText style={{ color: theme.accent, fontWeight: '800', fontSize: 13 }}>{coach.price}</AppText>
                        <AppText style={{ fontSize: 11, color: theme.muted }}>{coach.nextSlot}</AppText>
                      </View>
                      <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                        <View style={{
                          height: 36, borderRadius: 10, backgroundColor: theme.accent,
                          alignItems: 'center', justifyContent: 'center',
                        }}>
                          <AppText style={{ fontSize: 11, fontWeight: '800', color: theme.accentOnDark, letterSpacing: 0.5 }}>
                            BOOK SESSION
                          </AppText>
                        </View>
                      </Pressable>
                    </View>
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
