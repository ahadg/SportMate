import { View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SectionHeading } from '@/components/sportmate/section-heading';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { SurfaceCard } from '@/components/sportmate/surface-card';
import { useSportmateTheme } from '@/constants/sportmate-theme';
import {
  currentUser,
  performanceStats,
  profileAvailability,
  reviewCards,
} from '@/data/mock-data';

export function ProfileScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const twoCol = width >= 900;

  return (
    <ScreenShell>
      {/* Profile hero */}
      <Reveal delay={20}>
        <SurfaceCard tone="hero">
          <View style={{ flexDirection: width >= 620 ? 'row' : 'column', gap: 20, alignItems: width >= 620 ? 'flex-start' : 'stretch' }}>
            <AvatarBadge initials={currentUser.initials} size={80} heroMode showOnline />

            <View style={{ flex: 1, gap: 12 }}>
              <View style={{ gap: 4 }}>
                <AppText variant="display" tone="inverse" style={{ fontSize: 34, lineHeight: 38 }}>
                  {currentUser.name}
                </AppText>
                <AppText style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14 }}>
                  {currentUser.homeZone}
                </AppText>
              </View>

              <AppText style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14, lineHeight: 20 }}>
                {currentUser.bio}
              </AppText>

              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <SportBadge sport="Padel" />
                <SportBadge sport="Tennis" />
                <AppText
                  style={{ color: '#FBBF24', fontSize: 13, fontWeight: '600' }}>
                  ★ {currentUser.rating}
                </AppText>
                <Pill label={`${currentUser.reviews} reviews`} tone="inverse" />
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 8, alignSelf: width >= 620 ? 'flex-start' : 'stretch' }}>
              <ActionButton label="Edit profile" tone="inverse" />
              <ActionButton label="Share" tone="dark" />
            </View>
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Stats */}
      <Reveal delay={50}>
        <SurfaceCard tone="accent">
          <SectionHeading
            eyebrow="Stats tracker"
            title="Your performance over time"
          />
          <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
            {performanceStats.map((stat) => (
              <View
                key={stat.label}
                style={{
                  flexGrow: 1,
                  minWidth: 100,
                  padding: 16,
                  borderRadius: 12,
                  backgroundColor: 'rgba(255,255,255,0.55)',
                  alignItems: 'center',
                  gap: 4,
                }}>
                <AppText variant="metric">{stat.value}</AppText>
                <AppText variant="caption" tone="muted">{stat.label}</AppText>
              </View>
            ))}
          </View>

          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {[
              { icon: '#', label: 'Tournament player' },
              { icon: '|', label: '6-match streak' },
              { icon: '×', label: '4 active rivals' },
            ].map(({ icon, label }) => (
              <View
                key={label}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 7,
                  borderRadius: 999,
                  backgroundColor: 'rgba(255,255,255,0.55)',
                }}>
                <View
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 9,
                    backgroundColor: theme.accent,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <AppText style={{ color: '#fff', fontSize: 10, fontWeight: '700' }}>{icon}</AppText>
                </View>
                <AppText variant="caption" style={{ fontWeight: '600', color: theme.accent }}>{label}</AppText>
              </View>
            ))}
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Availability + courts */}
      <View style={{ flexDirection: twoCol ? 'row' : 'column', gap: 16 }}>
        <Reveal delay={80} style={{ flex: 1 }}>
          <SurfaceCard>
            <SectionHeading eyebrow="Availability" title="When you can play" />
            <View style={{ gap: 1, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: theme.border }}>
              {profileAvailability.map((slot, i) => (
                <View
                  key={slot.day}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                    backgroundColor: theme.surface,
                    borderBottomWidth: i < profileAvailability.length - 1 ? 1 : 0,
                    borderBottomColor: theme.border,
                  }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <View
                      style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.online }}
                    />
                    <AppText variant="bodyStrong">{slot.day}</AppText>
                  </View>
                  <AppText variant="caption" tone="muted">{slot.window}</AppText>
                </View>
              ))}
            </View>
            <ActionButton label="Update schedule" tone="ghost" fullWidth />
          </SurfaceCard>
        </Reveal>

        <Reveal delay={100} style={{ flex: 1 }}>
          <SurfaceCard tone="warm">
            <SectionHeading eyebrow="Usual courts" title="Where you play" />
            <View style={{ gap: 8 }}>
              {currentUser.usualCourts.map((court, i) => (
                <View
                  key={court}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    padding: 12,
                    borderRadius: 10,
                    backgroundColor: 'rgba(255,255,255,0.50)',
                  }}>
                  <View
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      backgroundColor: 'rgba(255,255,255,0.60)',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <AppText tone="warm" style={{ fontSize: 13, fontWeight: '700' }}>
                      {i + 1}
                    </AppText>
                  </View>
                  <AppText variant="bodyStrong" style={{ flex: 1 }}>{court}</AppText>
                </View>
              ))}
            </View>
            <ActionButton label="Add a court" tone="ghost" compact />
          </SurfaceCard>
        </Reveal>
      </View>

      {/* Reviews */}
      <Reveal delay={120}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Reviews"
            title="How others describe you"
            aside={<Pill label={`${currentUser.reviews} total`} tone="gold" />}
          />
          <View style={{ gap: 10 }}>
            {reviewCards.map((review) => (
              <View
                key={review.id}
                style={{
                  padding: 16,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: theme.border,
                  backgroundColor: theme.surfaceRaised,
                  gap: 10,
                }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <AvatarBadge initials={review.author.slice(0, 2).toUpperCase()} size={34} />
                    <AppText variant="bodyStrong">{review.author}</AppText>
                  </View>
                  <AppText
                    variant="caption"
                    style={{ color: theme.gold, fontWeight: '600' }}>
                    {'★'.repeat(Math.round(parseFloat(review.rating)))} {review.rating}
                  </AppText>
                </View>
                <AppText variant="caption" tone="muted">{review.body}</AppText>
              </View>
            ))}
          </View>
          <ActionButton label="See all reviews" tone="secondary" fullWidth />
        </SurfaceCard>
      </Reveal>
    </ScreenShell>
  );
}
