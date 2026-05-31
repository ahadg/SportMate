import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { useSportmateTheme } from '@/constants/sportmate-theme';
import { coaches, gearListings, reviewCards, spaces } from '@/data/mock-data';

const GROUP_COLORS = ['#E11D48', '#2563EB', '#D97706', '#059669'] as const;
const GROUP_ICONS = ['🎾', '🏓', '✈️', '🏆'] as const;

const GEAR_ICONS: Record<string, string> = {
  'padel': '🎾',
  'tennis': '🎾',
  'shoes': '👟',
  'racket': '🏓',
};

function getGearIcon(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('shoe') || lower.includes('asics')) return '👟';
  if (lower.includes('padel') || lower.includes('babolat')) return '🎾';
  if (lower.includes('racket')) return '🏓';
  return '🏅';
}

export function CommunityScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const edgePad = width >= 1024 ? 32 : width >= 768 ? 24 : 16;

  return (
    <ScreenShell>

      {/* ── Group spaces — story-ring style ── */}
      <Reveal delay={20}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <AppText variant="title">Your Groups</AppText>
              <AppText variant="caption" tone="muted">{spaces.length} active spaces</AppText>
            </View>
            <Pressable>
              <AppText variant="caption" tone="accent">+ Create →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 14 }}>
              {spaces.map((space, i) => {
                const color = GROUP_COLORS[i % GROUP_COLORS.length]!;
                const icon = GROUP_ICONS[i % GROUP_ICONS.length]!;
                return (
                  <Pressable key={space.id} style={({ pressed }) => ({ opacity: pressed ? 0.88 : 1 })}>
                    <View
                      style={{
                        width: 170,
                        borderRadius: 22,
                        borderCurve: 'continuous',
                        overflow: 'hidden',
                        borderWidth: 1.5,
                        borderColor: color + '40',
                        backgroundColor: theme.surface,
                        boxShadow: theme.shadow,
                      }}>
                      {/* Color header */}
                      <View
                        style={{
                          height: 80,
                          backgroundColor: color + '18',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'relative',
                        }}>
                        <View
                          style={{
                            position: 'absolute',
                            top: -20,
                            right: -20,
                            width: 70,
                            height: 70,
                            borderRadius: 35,
                            backgroundColor: color,
                            opacity: 0.10,
                          }}
                        />
                        <AppText style={{ fontSize: 32, lineHeight: 38 }}>{icon}</AppText>
                      </View>
                      {/* Info */}
                      <View style={{ padding: 14, gap: 8 }}>
                        <View style={{ gap: 2 }}>
                          <AppText variant="bodyStrong" style={{ fontSize: 13 }} numberOfLines={1}>
                            {space.name}
                          </AppText>
                          <AppText variant="caption" tone="muted" style={{ fontSize: 11 }}>
                            {space.members} members
                          </AppText>
                        </View>
                        <View
                          style={{
                            paddingHorizontal: 8,
                            paddingVertical: 4,
                            borderRadius: 8,
                            backgroundColor: color + '14',
                          }}>
                          <AppText style={{ fontSize: 10, color, fontWeight: '600' }} numberOfLines={1}>
                            {space.activity}
                          </AppText>
                        </View>
                        <ActionButton label="Open chat" tone="secondary" compact />
                      </View>
                    </View>
                  </Pressable>
                );
              })}

              {/* Add group CTA */}
              <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                <View
                  style={{
                    width: 170,
                    height: 220,
                    borderRadius: 22,
                    borderCurve: 'continuous',
                    borderWidth: 2,
                    borderColor: theme.border,
                    borderStyle: 'dashed',
                    backgroundColor: theme.surfaceSunken,
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                  }}>
                  <AppText style={{ fontSize: 32, lineHeight: 38, color: theme.faint }}>+</AppText>
                  <AppText variant="caption" tone="muted" style={{ textAlign: 'center' }}>
                    Create a space
                  </AppText>
                </View>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Coaches horizontal scroll ── */}
      <Reveal delay={60}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <AppText variant="title">Top Coaches</AppText>
              <AppText variant="caption" tone="muted">Book a session instantly</AppText>
            </View>
            <Pressable>
              <AppText variant="caption" tone="accent">View all →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {coaches.map((coach, i) => (
                <Pressable key={coach.id} style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}>
                  <View
                    style={{
                      width: 210,
                      borderRadius: 22,
                      borderCurve: 'continuous',
                      borderWidth: 1,
                      borderColor: theme.border,
                      backgroundColor: theme.surface,
                      overflow: 'hidden',
                      boxShadow: theme.shadow,
                    }}>
                    {/* Coach color banner */}
                    <View
                      style={{
                        height: 70,
                        backgroundColor: i === 0 ? '#E11D48' + '18' : '#D97706' + '18',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <AvatarBadge initials={coach.initials} size={52} showOnline />
                    </View>
                    <View style={{ padding: 16, gap: 10 }}>
                      <View style={{ gap: 3 }}>
                        <AppText variant="bodyStrong">{coach.name}</AppText>
                        <AppText variant="caption" tone="muted" style={{ lineHeight: 18 }}>
                          {coach.specialty}
                        </AppText>
                      </View>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <AppText style={{ color: theme.accent, fontWeight: '700', fontSize: 13 }}>
                          {coach.price}
                        </AppText>
                        <AppText variant="caption" tone="muted">{coach.nextSlot}</AppText>
                      </View>
                      <ActionButton label="Book session" tone="primary" compact />
                    </View>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Gear marketplace ── */}
      <Reveal delay={90}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <AppText variant="title">Gear Market</AppText>
              <AppText variant="caption" tone="muted">From your court network</AppText>
            </View>
            <Pill label="12 listings" tone="solid" />
          </View>
          <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
            {gearListings.map((listing) => {
              const icon = getGearIcon(listing.title);
              return (
                <Pressable
                  key={listing.id}
                  style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1, flex: 1, minWidth: width < 480 ? '100%' : 170 })}>
                  <View
                    style={{
                      borderRadius: 20,
                      borderCurve: 'continuous',
                      borderWidth: 1,
                      borderColor: theme.border,
                      backgroundColor: theme.surface,
                      overflow: 'hidden',
                      boxShadow: theme.shadow,
                    }}>
                    {/* Item visual */}
                    <View
                      style={{
                        height: 90,
                        backgroundColor: theme.surfaceSunken,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <AppText style={{ fontSize: 42, lineHeight: 50 }}>{icon}</AppText>
                    </View>
                    <View style={{ padding: 14, gap: 8 }}>
                      <View style={{ flexDirection: 'row', gap: 6 }}>
                        <Pill label={listing.condition} tone="default" />
                        <Pill label={listing.price} tone="solid" />
                      </View>
                      <AppText variant="bodyStrong" style={{ fontSize: 13 }}>{listing.title}</AppText>
                      <AppText variant="caption" tone="muted">
                        {listing.seller} · {listing.zone}
                      </AppText>
                      <ActionButton label="View listing" tone="secondary" compact />
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
          <ActionButton label="Post your gear →" tone="ghost" fullWidth />
        </View>
      </Reveal>

      {/* ── Reviews ── */}
      <Reveal delay={120}>
        <View style={{ gap: 14 }}>
          <AppText variant="title">Player Reviews</AppText>
          <View style={{ gap: 10 }}>
            {reviewCards.map((review) => (
              <Pressable key={review.id} style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}>
                <View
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
                      <AvatarBadge initials={review.author.slice(0, 2).toUpperCase()} size={40} />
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
              </Pressable>
            ))}
          </View>
        </View>
      </Reveal>

      {/* ── Expat onboarding ── */}
      <Reveal delay={150}>
        <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.94 : 1 })}>
          <View
            style={{
              borderRadius: 22,
              borderCurve: 'continuous',
              overflow: 'hidden',
              borderWidth: 1,
              borderColor: '#D97706' + '40',
              backgroundColor: '#D97706' + '10',
              padding: 22,
              gap: 14,
            }}>
            <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
              <View
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  backgroundColor: '#D97706' + '20',
                  borderWidth: 1,
                  borderColor: '#D97706' + '35',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <AppText style={{ fontSize: 28, lineHeight: 34 }}>✈️</AppText>
              </View>
              <View style={{ flex: 1, gap: 4 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <AppText variant="title">New to Dubai?</AppText>
                  <Pill label="Expat flow" tone="warm" />
                </View>
                <AppText variant="caption" tone="muted" style={{ lineHeight: 18 }}>
                  Find players near you in under 2 minutes. Sport, level, neighborhood — we handle the rest.
                </AppText>
              </View>
            </View>
            <ActionButton label="Start expat onboarding →" tone="primary" fullWidth />
          </View>
        </Pressable>
      </Reveal>

    </ScreenShell>
  );
}
