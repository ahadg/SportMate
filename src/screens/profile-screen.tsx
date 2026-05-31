import { Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { HeroGradient, useSportmateTheme } from '@/constants/sportmate-theme';
import { useAuthStore } from '@/store/auth-store';
import { useSportmateStore } from '@/store/sportmate-store';

const heroStyle: object = Platform.select({
  web: { backgroundImage: HeroGradient.web },
  default: { backgroundColor: HeroGradient.solid },
}) as object;

// Each stat tile has its own bold color
const STAT_COLORS = ['#C9FF47', '#FF3D71', '#00CFFF', '#FFB600'] as const;
const STAT_ICONS  = ['🏆',       '🔥',       '⚔️',       '📍']      as const;

const ACHIEVEMENTS = [
  { icon: '🏆', label: 'Tournament\nPlayer',  color: '#FFB600' },
  { icon: '🔥', label: '6-Match\nStreak',     color: '#FF3D71' },
  { icon: '⚔️', label: '4 Active\nRivals',    color: '#FF3D71' },
  { icon: '⭐', label: 'Top Rated\n4.8',      color: '#FFB600' },
  { icon: '🌍', label: 'Community\nPillar',   color: '#00CFFF' },
  { icon: '📊', label: 'Stats\nTracker',      color: '#C9FF47' },
] as const;

// Day availability with sport-coded colors
const DAY_COLORS: Record<string, string> = {
  Mon: '#FF3D71', Wed: '#C9FF47', Fri: '#00CFFF', Sun: '#FFB600',
};
const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function ProfileScreen() {
  const theme = useSportmateTheme();
  const authUser = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const currentUser = useSportmateStore((state) => state.currentUser);
  const performanceStats = useSportmateStore((state) => state.performanceStats);
  const profileAvailability = useSportmateStore((state) => state.profileAvailability);
  const reviewCards = useSportmateStore((state) => state.reviewCards);
  const { width } = useWindowDimensions();
  const edgePad = width >= 1024 ? 32 : width >= 768 ? 24 : 16;

  if (!currentUser) {
    return null;
  }

  return (
    <ScreenShell>

      {/* ── Profile hero ── */}
      <Reveal delay={20}>
        <View style={[{ borderRadius: 24, overflow: 'hidden', boxShadow: theme.shadowStrong }, heroStyle]}>
          {/* orbs */}
          <View style={{
            position: 'absolute', top: -70, right: -70,
            width: 220, height: 220, borderRadius: 110,
            backgroundColor: theme.accent, opacity: 0.07,
          }} />
          <View style={{
            position: 'absolute', bottom: -50, left: -50,
            width: 180, height: 180, borderRadius: 90,
            backgroundColor: '#FF3D71', opacity: 0.08,
          }} />

          <View style={{ padding: 24, gap: 22 }}>
            {/* top row */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <View style={{
                borderRadius: 46, borderWidth: 3,
                borderColor: theme.accent + '50', padding: 3,
              }}>
                <AvatarBadge initials={currentUser.initials} size={72} heroMode showOnline />
              </View>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                  <View style={{
                    height: 36, paddingHorizontal: 16, borderRadius: 10,
                    backgroundColor: 'rgba(255,255,255,0.12)',
                    borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <AppText style={{ color: '#FFF', fontWeight: '700', fontSize: 12, letterSpacing: 0.3 }}>EDIT</AppText>
                  </View>
                </Pressable>
                <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                  <View style={{
                    height: 36, paddingHorizontal: 16, borderRadius: 10,
                    backgroundColor: 'rgba(0,0,0,0.30)',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <AppText style={{ color: '#FFF', fontWeight: '700', fontSize: 12, letterSpacing: 0.3 }}>SHARE</AppText>
                  </View>
                </Pressable>
              </View>
            </View>

            {/* name + bio */}
            <View style={{ gap: 8 }}>
              <View style={{ gap: 3 }}>
                <AppText style={{ fontSize: 32, fontWeight: '900', color: '#FFFFFF', lineHeight: 36, letterSpacing: -0.7 }}>
                  {currentUser.name}
                </AppText>
                <AppText style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>
                  {currentUser.homeZone}
                </AppText>
              </View>
              <AppText style={{ fontSize: 14, color: 'rgba(255,255,255,0.60)', lineHeight: 20 }}>
                {currentUser.bio}
              </AppText>
            </View>

            {/* sport badges + rating */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <SportBadge sport="Padel" />
              <SportBadge sport="Tennis" />
              <View style={{
                flexDirection: 'row', alignItems: 'center', gap: 6,
                backgroundColor: 'rgba(255,182,0,0.18)', borderRadius: 10,
                paddingHorizontal: 10, paddingVertical: 5,
              }}>
                <AppText style={{ color: theme.gold, fontSize: 14 }}>★</AppText>
                <AppText style={{ color: '#FFF', fontWeight: '800', fontSize: 14 }}>{currentUser.rating}</AppText>
                <AppText style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>
                  ({currentUser.reviews} reviews)
                </AppText>
              </View>
            </View>
          </View>
        </View>
      </Reveal>

      {/* ── Performance stats — bold color tiles ── */}
      <Reveal delay={50}>
        <View style={{ gap: 14 }}>
          <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
            Performance
          </AppText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {performanceStats.map((stat, i) => {
              const color = STAT_COLORS[i % STAT_COLORS.length]!;
              const icon  = STAT_ICONS[i % STAT_ICONS.length]!;
              const textCol = color === '#C9FF47' ? '#080A12' : '#FFFFFF';
              return (
                <View key={stat.label} style={{
                  flex: 1, minWidth: width < 420 ? '44%' : 120,
                  borderRadius: 20, padding: 18, gap: 12, minHeight: 115,
                  backgroundColor: color, overflow: 'hidden',
                }}>
                  <View style={{
                    position: 'absolute', top: -18, right: -18,
                    width: 70, height: 70, borderRadius: 35,
                    backgroundColor: '#FFFFFF', opacity: 0.12,
                  }} />
                  <AppText style={{ fontSize: 30, lineHeight: 36 }}>{icon}</AppText>
                  <View style={{ gap: 2 }}>
                    <AppText style={{ fontSize: 32, fontWeight: '900', color: textCol, lineHeight: 36, letterSpacing: -1 }}>
                      {stat.value}
                    </AppText>
                    <AppText style={{ fontSize: 12, color: textCol, opacity: 0.70, fontWeight: '600' }}>
                      {stat.label}
                    </AppText>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </Reveal>

      {/* ── Achievements badge scroll ── */}
      <Reveal delay={80}>
        <View style={{ gap: 16 }}>
          <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
            Achievements
          </AppText>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 10 }}>
              {ACHIEVEMENTS.map((badge) => (
                <Pressable key={badge.label} style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                  <View style={{ alignItems: 'center', gap: 8, width: 76 }}>
                    <View style={{
                      width: 60, height: 60, borderRadius: 18,
                      backgroundColor: badge.color + '20',
                      borderWidth: 1.5, borderColor: badge.color + '40',
                      alignItems: 'center', justifyContent: 'center',
                    }}>
                      <AppText style={{ fontSize: 28 }}>{badge.icon}</AppText>
                    </View>
                    <AppText style={{
                      fontSize: 10, fontWeight: '700', color: theme.muted,
                      textAlign: 'center', lineHeight: 14,
                    }}>
                      {badge.label}
                    </AppText>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Availability — visual day blocks ── */}
      <Reveal delay={110}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
              When I Play
            </AppText>
            <Pressable>
              <View style={{
                height: 32, paddingHorizontal: 14, borderRadius: 9,
                borderWidth: 1.5, borderColor: theme.border,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <AppText style={{ fontSize: 11, fontWeight: '700', color: theme.muted }}>UPDATE</AppText>
              </View>
            </Pressable>
          </View>
          <View style={{ flexDirection: 'row', gap: 5 }}>
            {ALL_DAYS.map((day) => {
              const slot = profileAvailability.find((s) => s.day === day);
              const isActive = !!slot;
              const color = DAY_COLORS[day];
              return (
                <Pressable key={day} style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1, flex: 1 })}>
                  <View style={{
                    borderRadius: 12, paddingVertical: 13, alignItems: 'center', gap: 7,
                    backgroundColor: isActive && color ? color + '18' : theme.surfaceRaised,
                    borderWidth: 1.5,
                    borderColor: isActive && color ? color + '45' : theme.border,
                  }}>
                    <AppText style={{
                      fontSize: 11, fontWeight: '800', letterSpacing: 0.2,
                      color: isActive && color ? color : theme.faint,
                    }}>
                      {day.slice(0, 1)}
                    </AppText>
                    {isActive && color && (
                      <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: color }} />
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>
          <View style={{ gap: 6 }}>
            {profileAvailability.map((slot) => {
              const color = DAY_COLORS[slot.day] ?? theme.accent;
              return (
                <View key={slot.day} style={{
                  flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
                  paddingHorizontal: 14, paddingVertical: 12,
                  borderRadius: 12, backgroundColor: theme.surfaceRaised,
                  borderWidth: 1, borderColor: theme.border,
                }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color }} />
                    <AppText style={{ fontSize: 14, fontWeight: '800', color: theme.ink }}>{slot.day}</AppText>
                  </View>
                  <AppText style={{ fontSize: 12, color: theme.muted }}>{slot.window}</AppText>
                </View>
              );
            })}
          </View>
        </View>
      </Reveal>

      {/* ── My courts ── */}
      <Reveal delay={140}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
              My Courts
            </AppText>
            <Pressable>
              <AppText style={{ fontSize: 13, color: theme.accent, fontWeight: '700' }}>+ Add →</AppText>
            </Pressable>
          </View>
          <View style={{ gap: 8 }}>
            {currentUser.usualCourts.map((court, i) => (
              <Pressable key={court} style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
                <View style={{
                  flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16,
                  borderRadius: 16, borderWidth: 1, borderColor: theme.border,
                  backgroundColor: theme.surface, boxShadow: theme.shadow,
                }}>
                  <View style={{
                    width: 44, height: 44, borderRadius: 13,
                    backgroundColor: theme.accent + '18',
                    borderWidth: 1.5, borderColor: theme.accent + '30',
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <AppText style={{ fontSize: 20 }}>🎾</AppText>
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText style={{ fontSize: 14, fontWeight: '800', color: theme.ink }}>{court}</AppText>
                    <AppText style={{ fontSize: 11, color: theme.muted }}>Court {i + 1} of {currentUser.usualCourts.length}</AppText>
                  </View>
                  <AppText style={{ fontSize: 20, color: theme.faint }}>›</AppText>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </Reveal>

      {/* ── Reviews ── */}
      <Reveal delay={170}>
        <View style={{ gap: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ gap: 2 }}>
              <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
                Reviews
              </AppText>
              <AppText style={{ fontSize: 12, color: theme.muted }}>{currentUser.reviews} total</AppText>
            </View>
            <View style={{
              backgroundColor: theme.goldSurface, borderRadius: 10,
              paddingHorizontal: 10, paddingVertical: 5,
            }}>
              <AppText style={{ color: theme.gold, fontWeight: '800', fontSize: 13 }}>4.8 avg</AppText>
            </View>
          </View>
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
          <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
            <View style={{
              height: 48, borderRadius: 14,
              borderWidth: 1.5, borderColor: theme.border,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <AppText style={{ fontSize: 13, fontWeight: '700', color: theme.muted, letterSpacing: 0.3 }}>
                SEE ALL REVIEWS →
              </AppText>
            </View>
          </Pressable>
        </View>
      </Reveal>

      <Reveal delay={195}>
        <View
          style={{
            borderRadius: 20,
            padding: 18,
            gap: 14,
            borderWidth: 1,
            borderColor: theme.border,
            backgroundColor: theme.surface,
            boxShadow: theme.shadow,
          }}>
          <View style={{ gap: 4 }}>
            <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink, letterSpacing: -0.3 }}>
              Account
            </AppText>
            <AppText style={{ fontSize: 13, color: theme.muted, lineHeight: 19 }}>
              Signed in as {authUser?.email ?? 'your SportMate account'}.
            </AppText>
          </View>
          <ActionButton
            fullWidth
            label="Sign Out"
            onPress={() => {
              signOut().catch(() => {});
            }}
            tone="ghost"
          />
        </View>
      </Reveal>

    </ScreenShell>
  );
}
