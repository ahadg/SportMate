import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { useSportmateTheme } from '@/constants/sportmate-theme';
import { useSportmateStore } from '@/store/sportmate-store';

// Distinct color per group — vibrant, differentiated
const GROUP_PALETTE = [
  { color: '#FF3D71', icon: '🎾', bgGradient: 'linear-gradient(140deg, #4A0A1E 0%, #0F1220 100%)', solid: '#4A0A1E' },
  { color: '#00CFFF', icon: '🏓', bgGradient: 'linear-gradient(140deg, #00254A 0%, #0F1220 100%)', solid: '#00254A' },
  { color: '#C9FF47', icon: '✈️', bgGradient: 'linear-gradient(140deg, #1A2800 0%, #0F1220 100%)', solid: '#1A2800' },
] as const;

function getGearIcon(title: string) {
  const t = title.toLowerCase();
  if (t.includes('shoe') || t.includes('asics')) return '👟';
  if (t.includes('padel') || t.includes('babolat')) return '🎾';
  if (t.includes('racket')) return '🏓';
  return '🏅';
}

export function CommunityScreen() {
  const theme = useSportmateTheme();
  const coaches = useSportmateStore((state) => state.coaches);
  const gearListings = useSportmateStore((state) => state.gearListings);
  const reviewCards = useSportmateStore((state) => state.reviewCards);
  const spaces = useSportmateStore((state) => state.spaces);
  const { width } = useWindowDimensions();
  const edgePad = width >= 1024 ? 32 : width >= 768 ? 24 : 16;

  return (
    <ScreenShell>

      {/* ── Group spaces card carousel ── */}
      <Reveal delay={20}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ gap: 2 }}>
              <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
                Your Groups
              </AppText>
              <AppText style={{ fontSize: 12, color: theme.muted }}>{spaces.length} active spaces</AppText>
            </View>
            <Pressable>
              <AppText style={{ fontSize: 13, color: theme.accent, fontWeight: '700' }}>+ Create →</AppText>
            </Pressable>
          </View>

          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {spaces.map((space, i) => {
                const pal = GROUP_PALETTE[i % GROUP_PALETTE.length]!;
                const isWeb = typeof (globalThis as any).document !== 'undefined';
                const bannerBg = isWeb
                  ? { backgroundImage: pal.bgGradient }
                  : { backgroundColor: pal.solid };
                return (
                  <Pressable key={space.id} style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
                    <View style={{
                      width: 175, borderRadius: 22, overflow: 'hidden',
                      borderWidth: 1.5, borderColor: pal.color + '35',
                      backgroundColor: theme.surface, boxShadow: theme.shadow,
                    }}>
                      <View style={[{ height: 90, alignItems: 'center', justifyContent: 'center', position: 'relative' },
                        bannerBg as any]}>
                        <View style={{
                          position: 'absolute', top: -20, right: -20,
                          width: 80, height: 80, borderRadius: 40,
                          backgroundColor: pal.color, opacity: 0.15,
                        }} />
                        <AppText style={{ fontSize: 38, lineHeight: 46 }}>{pal.icon}</AppText>
                      </View>
                      <View style={{ padding: 14, gap: 10 }}>
                        <View style={{ gap: 2 }}>
                          <AppText style={{ fontSize: 14, fontWeight: '800', color: theme.ink }} numberOfLines={1}>
                            {space.name}
                          </AppText>
                          <AppText style={{ fontSize: 11, color: theme.muted }}>{space.members} members</AppText>
                        </View>
                        <View style={{
                          paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8,
                          backgroundColor: pal.color + '18',
                        }}>
                          <AppText style={{ fontSize: 10, color: pal.color, fontWeight: '700' }} numberOfLines={1}>
                            {space.activity}
                          </AppText>
                        </View>
                        <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                          <View style={{
                            height: 36, borderRadius: 10, backgroundColor: pal.color,
                            alignItems: 'center', justifyContent: 'center',
                          }}>
                            <AppText style={{ fontSize: 11, fontWeight: '800', color: '#080A12', letterSpacing: 0.5 }}>
                              OPEN CHAT
                            </AppText>
                          </View>
                        </Pressable>
                      </View>
                    </View>
                  </Pressable>
                );
              })}
              {/* Add space CTA */}
              <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}>
                <View style={{
                  width: 175, height: 228, borderRadius: 22,
                  borderWidth: 2, borderColor: theme.border,
                  borderStyle: 'dashed', backgroundColor: theme.surfaceRaised,
                  alignItems: 'center', justifyContent: 'center', gap: 8,
                }}>
                  <View style={{
                    width: 44, height: 44, borderRadius: 14,
                    backgroundColor: theme.surfaceSunken, borderWidth: 1.5,
                    borderColor: theme.border, alignItems: 'center', justifyContent: 'center',
                  }}>
                    <AppText style={{ fontSize: 22, color: theme.faint }}>+</AppText>
                  </View>
                  <AppText style={{ fontSize: 12, fontWeight: '700', color: theme.muted, textAlign: 'center' }}>
                    Create a space
                  </AppText>
                </View>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Coaches carousel ── */}
      <Reveal delay={55}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ gap: 2 }}>
              <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
                Top Coaches
              </AppText>
              <AppText style={{ fontSize: 12, color: theme.muted }}>Book a session instantly</AppText>
            </View>
            <Pressable>
              <AppText style={{ fontSize: 13, color: theme.accent, fontWeight: '700' }}>View all →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {coaches.map((coach, i) => {
                const bannerColor = i === 0 ? '#FF3D71' : '#FFB600';
                return (
                  <Pressable key={coach.id} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                    <View style={{
                      width: 210, borderRadius: 22, overflow: 'hidden',
                      borderWidth: 1, borderColor: theme.border,
                      backgroundColor: theme.surface, boxShadow: theme.shadow,
                    }}>
                      <View style={{
                        height: 80, alignItems: 'center', justifyContent: 'center',
                        backgroundColor: bannerColor + '20',
                      }}>
                        <AvatarBadge initials={coach.initials} size={52} showOnline />
                      </View>
                      <View style={{ padding: 16, gap: 10 }}>
                        <View style={{ gap: 3 }}>
                          <AppText style={{ fontSize: 15, fontWeight: '800', color: theme.ink }}>{coach.name}</AppText>
                          <AppText style={{ fontSize: 12, color: theme.muted, lineHeight: 18 }}>{coach.specialty}</AppText>
                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                          <AppText style={{ color: theme.accent, fontWeight: '800', fontSize: 14 }}>{coach.price}</AppText>
                          <AppText style={{ fontSize: 11, color: theme.muted }}>{coach.nextSlot}</AppText>
                        </View>
                        <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                          <View style={{
                            height: 38, borderRadius: 11, backgroundColor: theme.accent,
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
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Gear marketplace grid ── */}
      <Reveal delay={85}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ gap: 2 }}>
              <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
                Gear Market
              </AppText>
              <AppText style={{ fontSize: 12, color: theme.muted }}>From your court network</AppText>
            </View>
            <View style={{
              backgroundColor: theme.cyan, borderRadius: 20,
              paddingHorizontal: 10, paddingVertical: 4,
            }}>
              <AppText style={{ fontSize: 11, fontWeight: '800', color: '#080A12', letterSpacing: 0.5 }}>
                12 LISTINGS
              </AppText>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
            {gearListings.map((listing) => {
              const icon = getGearIcon(listing.title);
              return (
                <Pressable key={listing.id}
                  style={({ pressed }) => ({
                    opacity: pressed ? 0.9 : 1,
                    flex: 1, minWidth: width < 480 ? '100%' : 165,
                  })}>
                  <View style={{
                    borderRadius: 20, overflow: 'hidden',
                    borderWidth: 1, borderColor: theme.border,
                    backgroundColor: theme.surface, boxShadow: theme.shadow,
                  }}>
                    <View style={{
                      height: 100, backgroundColor: theme.surfaceRaised,
                      alignItems: 'center', justifyContent: 'center',
                    }}>
                      <AppText style={{ fontSize: 48 }}>{icon}</AppText>
                    </View>
                    <View style={{ padding: 14, gap: 8 }}>
                      <View style={{ flexDirection: 'row', gap: 6 }}>
                        <View style={{
                          backgroundColor: theme.surfaceRaised, borderRadius: 7,
                          borderWidth: 1, borderColor: theme.border,
                          paddingHorizontal: 7, paddingVertical: 3,
                        }}>
                          <AppText style={{ fontSize: 10, fontWeight: '600', color: theme.muted }}>
                            {listing.condition}
                          </AppText>
                        </View>
                        <View style={{
                          backgroundColor: theme.accent, borderRadius: 7,
                          paddingHorizontal: 7, paddingVertical: 3,
                        }}>
                          <AppText style={{ fontSize: 10, fontWeight: '800', color: theme.accentOnDark }}>
                            {listing.price}
                          </AppText>
                        </View>
                      </View>
                      <AppText style={{ fontSize: 14, fontWeight: '800', color: theme.ink }}>{listing.title}</AppText>
                      <AppText style={{ fontSize: 12, color: theme.muted }}>{listing.seller} · {listing.zone}</AppText>
                      <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                        <View style={{
                          height: 36, borderRadius: 10,
                          borderWidth: 1.5, borderColor: theme.border,
                          alignItems: 'center', justifyContent: 'center',
                        }}>
                          <AppText style={{ fontSize: 11, fontWeight: '700', color: theme.ink, letterSpacing: 0.3 }}>
                            VIEW LISTING
                          </AppText>
                        </View>
                      </Pressable>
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
                POST YOUR GEAR →
              </AppText>
            </View>
          </Pressable>
        </View>
      </Reveal>

      {/* ── Reviews ── */}
      <Reveal delay={115}>
        <View style={{ gap: 16 }}>
          <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
            Player Reviews
          </AppText>
          <View style={{ gap: 10 }}>
            {reviewCards.map((review) => (
              <View key={review.id} style={{
                borderRadius: 18, borderWidth: 1, borderColor: theme.border,
                backgroundColor: theme.surface, padding: 18, gap: 12,
                boxShadow: theme.shadow,
              }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <AvatarBadge initials={review.author.slice(0, 2).toUpperCase()} size={40} />
                    <View style={{ gap: 2 }}>
                      <AppText style={{ fontSize: 14, fontWeight: '800', color: theme.ink }}>{review.author}</AppText>
                      <AppText style={{ fontSize: 11, color: theme.muted }}>Verified player</AppText>
                    </View>
                  </View>
                  <View style={{
                    backgroundColor: theme.goldSurface, borderRadius: 10,
                    paddingHorizontal: 10, paddingVertical: 5,
                  }}>
                    <AppText style={{ color: theme.gold, fontWeight: '800', fontSize: 13 }}>★ {review.rating}</AppText>
                  </View>
                </View>
                <AppText style={{ fontSize: 13, color: theme.muted, lineHeight: 20, fontStyle: 'italic' }}>
                  "{review.body}"
                </AppText>
              </View>
            ))}
          </View>
        </View>
      </Reveal>

      {/* ── Expat card ── */}
      <Reveal delay={140}>
        <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
          <View style={{
            borderRadius: 22, overflow: 'hidden',
            borderWidth: 1.5, borderColor: theme.gold + '35',
            backgroundColor: theme.gold + '0E', padding: 22, gap: 16,
          }}>
            <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
              <View style={{
                width: 56, height: 56, borderRadius: 16,
                backgroundColor: theme.gold + '1A', borderWidth: 1, borderColor: theme.gold + '30',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <AppText style={{ fontSize: 28 }}>✈️</AppText>
              </View>
              <View style={{ flex: 1, gap: 4 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <AppText style={{ fontSize: 17, fontWeight: '800', color: theme.ink }}>New to Dubai?</AppText>
                  <View style={{
                    backgroundColor: theme.gold, borderRadius: 8,
                    paddingHorizontal: 8, paddingVertical: 3,
                  }}>
                    <AppText style={{ fontSize: 9, fontWeight: '800', color: '#080A12', letterSpacing: 0.5 }}>
                      EXPAT FLOW
                    </AppText>
                  </View>
                </View>
                <AppText style={{ fontSize: 13, color: theme.muted, lineHeight: 19 }}>
                  Find players near you in under 2 minutes. Sport, level, neighborhood — we handle the rest.
                </AppText>
              </View>
            </View>
            <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
              <View style={{
                height: 48, borderRadius: 14, backgroundColor: theme.gold,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <AppText style={{ fontSize: 13, fontWeight: '800', color: '#080A12', letterSpacing: 0.5 }}>
                  START EXPAT ONBOARDING →
                </AppText>
              </View>
            </Pressable>
          </View>
        </Pressable>
      </Reveal>

    </ScreenShell>
  );
}
