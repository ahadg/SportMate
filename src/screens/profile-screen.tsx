import { Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { CourtGradients, useSportmateTheme } from '@/constants/sportmate-theme';
import {
  currentUser,
  performanceStats,
  profileAvailability,
  reviewCards,
} from '@/data/mock-data';

const heroGradient = Platform.select({
  web: { backgroundImage: CourtGradients[0]!.web },
  default: { backgroundColor: CourtGradients[0]!.solid },
}) as object;

const STAT_STYLES = [
  { color: '#22C55E', icon: '🏆' },
  { color: '#F97316', icon: '🔥' },
  { color: '#E11D48', icon: '⚔️' },
  { color: '#2563EB', icon: '📍' },
] as const;

const ACHIEVEMENT_BADGES = [
  { icon: '🏆', label: 'Tournament', color: '#D97706' },
  { icon: '🔥', label: '6-match streak', color: '#F97316' },
  { icon: '⚔️', label: '4 rivals', color: '#E11D48' },
  { icon: '⭐', label: 'Top rated', color: '#D97706' },
  { icon: '🌍', label: 'Community', color: '#2563EB' },
  { icon: '📊', label: 'Stats tracker', color: '#059669' },
] as const;

const DAY_COLORS: Record<string, string> = {
  Mon: '#E11D48',
  Tue: '#64748B',
  Wed: '#2563EB',
  Thu: '#64748B',
  Fri: '#059669',
  Sat: '#64748B',
  Sun: '#D97706',
};

export function ProfileScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const edgePad = width >= 1024 ? 32 : width >= 768 ? 24 : 16;

  return (
    <ScreenShell>

      {/* ── Profile hero ── */}
      <Reveal delay={20}>
        <View
          style={[
            {
              borderRadius: 24,
              borderCurve: 'continuous',
              overflow: 'hidden',
              boxShadow: '0 8px 32px rgba(0,0,0,0.28)',
            },
            heroGradient,
          ]}>
          {/* Orb decorations */}
          <View
            style={{
              position: 'absolute',
              top: -60,
              right: -60,
              width: 200,
              height: 200,
              borderRadius: 100,
              backgroundColor: '#FFFFFF',
              opacity: 0.05,
            }}
          />
          <View style={{ padding: 24, gap: 20 }}>
            {/* Avatar + action row */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <View
                style={{
                  borderRadius: 46,
                  borderWidth: 3,
                  borderColor: 'rgba(255,255,255,0.35)',
                  padding: 3,
                }}>
                <AvatarBadge initials={currentUser.initials} size={72} heroMode showOnline />
              </View>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <ActionButton label="Edit" tone="inverse" compact />
                <ActionButton label="Share" tone="dark" compact />
              </View>
            </View>

            {/* Name + details */}
            <View style={{ gap: 8 }}>
              <View style={{ gap: 3 }}>
                <AppText style={{ color: '#FFFFFF', fontSize: 30, fontWeight: '800', lineHeight: 34 }}>
                  {currentUser.name}
                </AppText>
                <AppText style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14 }}>
                  {currentUser.homeZone}
                </AppText>
              </View>
              <AppText style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14, lineHeight: 20 }}>
                {currentUser.bio}
              </AppText>
            </View>

            {/* Sports + rating row */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <SportBadge sport="Padel" />
              <SportBadge sport="Tennis" />
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  borderRadius: 10,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                }}>
                <AppText style={{ color: '#FBBF24', fontSize: 14 }}>★</AppText>
                <AppText style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 14 }}>
                  {currentUser.rating}
                </AppText>
                <AppText style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>
                  ({currentUser.reviews} reviews)
                </AppText>
              </View>
            </View>
          </View>
        </View>
      </Reveal>

      {/* ── Stats — colorful icon tiles ── */}
      <Reveal delay={50}>
        <View style={{ gap: 12 }}>
          <AppText variant="title">Performance</AppText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {performanceStats.map((stat, i) => {
              const style = STAT_STYLES[i % STAT_STYLES.length]!;
              return (
                <View
                  key={stat.label}
                  style={{
                    flex: 1,
                    minWidth: width < 480 ? '45%' : 120,
                    borderRadius: 20,
                    borderCurve: 'continuous',
                    padding: 18,
                    gap: 10,
                    backgroundColor: style.color + '14',
                    borderWidth: 1.5,
                    borderColor: style.color + '28',
                    overflow: 'hidden',
                  }}>
                  <View
                    style={{
                      position: 'absolute',
                      top: -20,
                      right: -20,
                      width: 70,
                      height: 70,
                      borderRadius: 35,
                      backgroundColor: style.color,
                      opacity: 0.09,
                    }}
                  />
                  <AppText style={{ fontSize: 28, lineHeight: 34 }}>{style.icon}</AppText>
                  <View style={{ gap: 2 }}>
                    <AppText style={{ fontSize: 30, fontWeight: '900', color: style.color, lineHeight: 34 }}>
                      {stat.value}
                    </AppText>
                    <AppText variant="caption" tone="muted">{stat.label}</AppText>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </Reveal>

      {/* ── Achievement badges ── */}
      <Reveal delay={80}>
        <View style={{ gap: 14 }}>
          <AppText variant="title">Achievements</AppText>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 10 }}>
              {ACHIEVEMENT_BADGES.map((badge) => (
                <Pressable key={badge.label} style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
                  <View
                    style={{
                      alignItems: 'center',
                      gap: 8,
                      width: 80,
                    }}>
                    <View
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: 18,
                        backgroundColor: badge.color + '18',
                        borderWidth: 1.5,
                        borderColor: badge.color + '30',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <AppText style={{ fontSize: 28, lineHeight: 34 }}>{badge.icon}</AppText>
                    </View>
                    <AppText
                      variant="caption"
                      style={{ textAlign: 'center', fontSize: 10, color: theme.muted, lineHeight: 14 }}
                      numberOfLines={2}>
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
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText variant="title">When I Play</AppText>
            <ActionButton label="Update" tone="secondary" compact />
          </View>
          <View
            style={{
              flexDirection: 'row',
              gap: 6,
              flexWrap: 'wrap',
            }}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => {
              const slot = profileAvailability.find((s) => s.day === day);
              const isActive = !!slot;
              const color = isActive ? (DAY_COLORS[day] ?? theme.accent) : theme.border;
              return (
                <Pressable key={day} style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1, flex: 1, minWidth: 40 })}>
                  <View
                    style={{
                      borderRadius: 14,
                      borderCurve: 'continuous',
                      borderWidth: 1.5,
                      borderColor: isActive ? color + '50' : theme.border,
                      backgroundColor: isActive ? color + '14' : theme.surfaceSunken,
                      paddingVertical: 12,
                      alignItems: 'center',
                      gap: 6,
                    }}>
                    <AppText
                      style={{
                        fontSize: 12,
                        fontWeight: '700',
                        color: isActive ? color : theme.faint,
                        letterSpacing: 0.5,
                      }}>
                      {day}
                    </AppText>
                    {isActive && (
                      <View
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 3,
                          backgroundColor: color,
                        }}
                      />
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>
          {/* Time slots */}
          <View style={{ gap: 6 }}>
            {profileAvailability.map((slot) => (
              <View
                key={slot.day}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  borderRadius: 12,
                  backgroundColor: theme.surfaceSunken,
                  borderWidth: 1,
                  borderColor: theme.border,
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <View
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: DAY_COLORS[slot.day] ?? theme.accent,
                    }}
                  />
                  <AppText variant="bodyStrong">{slot.day}</AppText>
                </View>
                <AppText variant="caption" tone="muted">{slot.window}</AppText>
              </View>
            ))}
          </View>
        </View>
      </Reveal>

      {/* ── My courts ── */}
      <Reveal delay={140}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText variant="title">My Courts</AppText>
            <ActionButton label="+ Add court" tone="secondary" compact />
          </View>
          <View style={{ gap: 8 }}>
            {currentUser.usualCourts.map((court, i) => (
              <Pressable key={court} style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 14,
                    padding: 16,
                    borderRadius: 16,
                    borderCurve: 'continuous',
                    borderWidth: 1,
                    borderColor: theme.border,
                    backgroundColor: theme.surface,
                    boxShadow: theme.shadow,
                  }}>
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      backgroundColor: theme.accentSurface,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <AppText style={{ fontSize: 18, lineHeight: 22 }}>🎾</AppText>
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText variant="bodyStrong">{court}</AppText>
                    <AppText variant="caption" tone="muted">Court {i + 1} of {currentUser.usualCourts.length}</AppText>
                  </View>
                  <AppText style={{ color: theme.faint, fontSize: 16 }}>›</AppText>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </Reveal>

      {/* ── Reviews ── */}
      <Reveal delay={170}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <AppText variant="title">Reviews</AppText>
              <AppText variant="caption" tone="muted">{currentUser.reviews} total</AppText>
            </View>
            <Pill label="4.8 avg" tone="gold" />
          </View>
          <View style={{ gap: 10 }}>
            {reviewCards.map((review) => (
              <View
                key={review.id}
                style={{
                  borderRadius: 18,
                  borderCurve: 'continuous',
                  borderWidth: 1,
                  borderColor: theme.border,
                  backgroundColor: theme.surface,
                  padding: 18,
                  gap: 12,
                  boxShadow: theme.shadow,
                }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <AvatarBadge initials={review.author.slice(0, 2).toUpperCase()} size={38} />
                    <View style={{ gap: 1 }}>
                      <AppText variant="bodyStrong">{review.author}</AppText>
                      <AppText variant="caption" tone="muted">Verified player</AppText>
                    </View>
                  </View>
                  <View
                    style={{
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                      borderRadius: 10,
                      backgroundColor: theme.goldSurface,
                    }}>
                    <AppText style={{ color: theme.gold, fontWeight: '700', fontSize: 13 }}>
                      ★ {review.rating}
                    </AppText>
                  </View>
                </View>
                <AppText
                  variant="caption"
                  tone="muted"
                  style={{ lineHeight: 20, fontStyle: 'italic' }}>
                  "{review.body}"
                </AppText>
              </View>
            ))}
          </View>
          <ActionButton label="See all reviews →" tone="ghost" fullWidth />
        </View>
      </Reveal>

    </ScreenShell>
  );
}
