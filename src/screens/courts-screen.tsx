import { Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { useState } from 'react';

import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { RadarMap } from '@/components/sportmate/radar-map';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { CourtGradients, useSportmateTheme } from '@/constants/sportmate-theme';
import { useSportmateStore } from '@/store/sportmate-store';

const gradientStyle = (i: number): object =>
  Platform.select({
    web: { backgroundImage: CourtGradients[i % CourtGradients.length]!.web },
    default: { backgroundColor: CourtGradients[i % CourtGradients.length]!.solid },
  }) as object;

const SPORT_FILTERS = ['All', 'Padel', 'Tennis', 'Pickle'] as const;

// Sport filter pill colors (accent color when active)
const FILTER_COLORS: Record<string, string> = {
  All:    '#C9FF47',
  Padel:  '#FF3D71',
  Tennis: '#FFB600',
  Pickle: '#00CFFF',
};

const VENUE_FEATURES = [
  { icon: '📋', title: 'Live availability', detail: 'Open courts & flash deals' },
  { icon: '🏆', title: 'Tournaments', detail: 'In-app payment & waitlists' },
  { icon: '📍', title: 'Arrival tracking', detail: 'See players on-site' },
  { icon: '💳', title: 'Split payments', detail: 'Auto-split confirmed players' },
] as const;

export function CourtsScreen() {
  const theme = useSportmateTheme();
  const featuredCourts = useSportmateStore((state) => state.featuredCourts);
  const players = useSportmateStore((state) => state.players);
  const tournaments = useSportmateStore((state) => state.tournaments);
  const { width } = useWindowDimensions();
  const edgePad = width >= 1024 ? 32 : width >= 768 ? 24 : 16;
  const twoCol = width >= 900;
  const [sportFilter, setSportFilter] = useState<typeof SPORT_FILTERS[number]>('All');

  const courtMarkers = featuredCourts.map((c, i) => ({
    id: c.id, x: c.markerX, y: c.markerY, label: c.name,
    meta: i === 0 ? 'Players arriving now' : c.openSlots,
    state: i === 0 ? ('arrived' as const) : i === 1 ? ('moving' as const) : ('new' as const),
  }));

  return (
    <ScreenShell>

      {/* ── Live stats ticker ── */}
      <Reveal delay={20}>
        <View style={{
          flexDirection: 'row', borderRadius: 20,
          backgroundColor: theme.surface, borderWidth: 1, borderColor: theme.border,
          overflow: 'hidden', boxShadow: theme.shadow,
        }}>
          {[
            { value: '18', label: 'Courts', color: theme.accent },
            { value: '4',  label: 'Open now', color: theme.online },
            { value: '3',  label: 'Tourneys', color: theme.gold },
          ].map((s, i) => (
            <View key={s.label} style={{
              flex: 1, alignItems: 'center', paddingVertical: 18, gap: 4,
              borderRightWidth: i < 2 ? 1 : 0, borderRightColor: theme.border,
            }}>
              <AppText style={{ fontSize: 30, fontWeight: '900', color: s.color, lineHeight: 34, letterSpacing: -1 }}>
                {s.value}
              </AppText>
              <AppText style={{ fontSize: 11, color: theme.muted, fontWeight: '600', letterSpacing: 0.3 }}>
                {s.label}
              </AppText>
            </View>
          ))}
        </View>
      </Reveal>

      {/* ── Sport filter pills ── */}
      <Reveal delay={40}>
        <View style={{ marginHorizontal: -edgePad }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: edgePad, gap: 8 }}>
            {SPORT_FILTERS.map((f) => {
              const active = sportFilter === f;
              const col = FILTER_COLORS[f] ?? theme.accent;
              return (
                <Pressable key={f} onPress={() => setSportFilter(f)}
                  style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}>
                  <View style={{
                    paddingHorizontal: 20, paddingVertical: 10, borderRadius: 999,
                    backgroundColor: active ? col : theme.surfaceRaised,
                    borderWidth: 1.5, borderColor: active ? col : theme.border,
                  }}>
                    <AppText style={{
                      fontSize: 13, fontWeight: '800', letterSpacing: 0.2,
                      color: active ? (f === 'All' ? '#080A12' : '#080A12') : theme.muted,
                    }}>
                      {f}
                    </AppText>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </Reveal>

      {/* ── Featured courts carousel ── */}
      <Reveal delay={65}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
              Featured Courts
            </AppText>
            <Pressable>
              <AppText style={{ fontSize: 13, color: theme.accent, fontWeight: '700' }}>View all →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 14 }}>
              {featuredCourts.map((court, i) => (
                <Pressable key={court.id} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                  <View style={{
                    width: 230, borderRadius: 22, overflow: 'hidden',
                    borderWidth: i === 0 ? 2 : 1,
                    borderColor: i === 0 ? theme.accent : theme.border,
                    backgroundColor: theme.surface,
                    boxShadow: i === 0 ? theme.glow : theme.shadow,
                  }}>
                    <View style={[{
                      height: 150, justifyContent: 'space-between',
                      padding: 14, flexDirection: 'row', alignItems: 'flex-start',
                    }, gradientStyle(i)]}>
                      <View style={{ gap: 6 }}>
                        {i === 0 && (
                          <View style={{
                            backgroundColor: theme.urgent, borderRadius: 8,
                            paddingHorizontal: 10, paddingVertical: 4,
                          }}>
                            <AppText style={{ color: '#FFF', fontWeight: '800', fontSize: 10, letterSpacing: 0.5 }}>
                              HOT NOW
                            </AppText>
                          </View>
                        )}
                      </View>
                      <View style={{ alignItems: 'flex-end', gap: 6 }}>
                        <View style={{
                          backgroundColor: 'rgba(0,0,0,0.50)', borderRadius: 8,
                          paddingHorizontal: 10, paddingVertical: 4,
                        }}>
                          <AppText style={{ color: '#FFF', fontWeight: '900', fontSize: 15 }}>{court.price}</AppText>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                          <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.online }} />
                          <AppText style={{ color: 'rgba(255,255,255,0.75)', fontSize: 11, fontWeight: '600' }}>
                            {court.openSlots}
                          </AppText>
                        </View>
                      </View>
                    </View>
                    <View style={{ padding: 16, gap: 10 }}>
                      <View style={{ gap: 3 }}>
                        <AppText style={{ fontSize: 16, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
                          {court.name}
                        </AppText>
                        <AppText style={{ fontSize: 12, color: theme.muted }}>{court.area}</AppText>
                      </View>
                      <AppText style={{ fontSize: 12, color: theme.muted, lineHeight: 18 }}>{court.vibe}</AppText>
                      <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                        <View style={{
                          height: 40, borderRadius: 12,
                          backgroundColor: i === 0 ? theme.accent : theme.surfaceRaised,
                          borderWidth: i === 0 ? 0 : 1.5,
                          borderColor: i === 0 ? 'transparent' : theme.border,
                          alignItems: 'center', justifyContent: 'center',
                        }}>
                          <AppText style={{
                            fontSize: 12, fontWeight: '800', letterSpacing: 0.5,
                            color: i === 0 ? theme.accentOnDark : theme.ink,
                          }}>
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

      {/* ── Live map ── */}
      <Reveal delay={90}>
        <View style={{ gap: 14 }}>
          <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
            Live Court Map
          </AppText>
          <RadarMap
            title="District view · Dubai"
            subtitle="See when your crew has arrived at the court."
            markers={courtMarkers}
          />
        </View>
      </Reveal>

      {/* ── Tournaments carousel ── */}
      <Reveal delay={115}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
              Tournaments
            </AppText>
            <View style={{
              backgroundColor: theme.gold, borderRadius: 20,
              paddingHorizontal: 10, paddingVertical: 4,
            }}>
              <AppText style={{ fontSize: 11, fontWeight: '800', color: '#080A12', letterSpacing: 0.5 }}>
                PAY IN-APP
              </AppText>
            </View>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {tournaments.map((event, i) => (
                <Pressable key={event.id} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                  <View style={[{ width: 270, borderRadius: 22, overflow: 'hidden' }, gradientStyle(i + 1)]}>
                    <View style={{
                      position: 'absolute', top: -50, right: -50,
                      width: 160, height: 160, borderRadius: 80,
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
                        <View style={{
                          backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 8,
                          paddingHorizontal: 8, paddingVertical: 3,
                        }}>
                          <AppText style={{ color: 'rgba(255,255,255,0.70)', fontSize: 11, fontWeight: '600' }}>
                            {event.date}
                          </AppText>
                        </View>
                      </View>
                      <View style={{ gap: 5 }}>
                        <AppText style={{ fontSize: 19, fontWeight: '900', color: '#FFFFFF', lineHeight: 23, letterSpacing: -0.3 }}>
                          {event.title}
                        </AppText>
                        <AppText style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{event.host}</AppText>
                        <AppText style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', lineHeight: 17 }}>
                          {event.note}
                        </AppText>
                      </View>
                      <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
                        <View style={{
                          height: 42, borderRadius: 12, backgroundColor: theme.accent,
                          alignItems: 'center', justifyContent: 'center',
                        }}>
                          <AppText style={{ fontSize: 12, fontWeight: '800', color: theme.accentOnDark, letterSpacing: 0.5 }}>
                            REGISTER & PAY →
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

      {/* ── Players en route ── */}
      <Reveal delay={140}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
              Players En Route
            </AppText>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: theme.online }} />
              <AppText style={{ fontSize: 12, color: theme.muted, fontWeight: '600' }}>Live</AppText>
            </View>
          </View>
          <View style={{
            borderRadius: 18, overflow: 'hidden',
            borderWidth: 1, borderColor: theme.border, backgroundColor: theme.surface,
          }}>
            {players.slice(0, 3).map((p, i) => {
              const onsite = p.arrivalStatus.includes('Reached') ||
                p.arrivalStatus.includes('now') || p.arrivalStatus.includes('Warm-up');
              return (
                <View key={p.id} style={{
                  flexDirection: 'row', alignItems: 'center', gap: 14,
                  paddingHorizontal: 16, paddingVertical: 14,
                  borderBottomWidth: i < 2 ? 1 : 0, borderBottomColor: theme.border,
                }}>
                  <AvatarBadge initials={p.initials} size={44} showOnline={onsite} />
                  <View style={{ flex: 1 }}>
                    <AppText style={{ fontSize: 14, fontWeight: '800', color: theme.ink }}>{p.name}</AppText>
                    <AppText style={{ fontSize: 12, fontWeight: '600', color: onsite ? theme.online : theme.muted }}>
                      {p.arrivalStatus}
                    </AppText>
                  </View>
                  <AppText style={{ fontSize: 12, color: theme.muted }}>{p.usualCourt.split(',')[0]}</AppText>
                </View>
              );
            })}
          </View>
        </View>
      </Reveal>

      {/* ── Venue portal ── */}
      <Reveal delay={165}>
        <View style={{
          borderRadius: 22, borderWidth: 1, borderColor: theme.border,
          backgroundColor: theme.surface, padding: 22, gap: 18,
          boxShadow: theme.shadow,
        }}>
          <View style={{ gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View style={{ width: 3, height: 18, borderRadius: 2, backgroundColor: theme.accent }} />
              <AppText style={{ fontSize: 11, fontWeight: '800', color: theme.accent, letterSpacing: 1.2 }}>
                FOR VENUES
              </AppText>
            </View>
            <AppText style={{ fontSize: 22, fontWeight: '900', color: theme.ink, letterSpacing: -0.4 }}>
              What clubs can manage
            </AppText>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
            {VENUE_FEATURES.map((f) => (
              <View key={f.title} style={{
                flex: 1, minWidth: 148,
                flexDirection: 'row', gap: 10, alignItems: 'flex-start',
                padding: 14, borderRadius: 14,
                backgroundColor: theme.surfaceRaised,
                borderWidth: 1, borderColor: theme.border,
              }}>
                <AppText style={{ fontSize: 20 }}>{f.icon}</AppText>
                <View style={{ flex: 1, gap: 2 }}>
                  <AppText style={{ fontSize: 13, fontWeight: '800', color: theme.ink }}>{f.title}</AppText>
                  <AppText style={{ fontSize: 11, color: theme.muted }}>{f.detail}</AppText>
                </View>
              </View>
            ))}
          </View>
          <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
            <View style={{
              height: 48, borderRadius: 14, backgroundColor: theme.accent,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <AppText style={{ fontSize: 13, fontWeight: '800', color: theme.accentOnDark, letterSpacing: 0.5 }}>
                REGISTER YOUR CLUB →
              </AppText>
            </View>
          </Pressable>
        </View>
      </Reveal>

    </ScreenShell>
  );
}
