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
  const twoColumn = width >= 980;

  return (
    <ScreenShell>
      {/* Profile hero */}
      <Reveal delay={30}>
        <SurfaceCard tone="contrast">
          <View style={{ flexDirection: width >= 680 ? 'row' : 'column', gap: 20, alignItems: width >= 680 ? 'center' : 'flex-start' }}>
            <AvatarBadge initials={currentUser.initials} size={80} tone="contrast" showOnline />

            <View style={{ flex: 1, gap: 10 }}>
              <View style={{ gap: 4 }}>
                <AppText variant="display" tone="inverse">
                  {currentUser.name}
                </AppText>
                <AppText style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14, fontWeight: '500' }}>
                  {currentUser.homeZone} · {currentUser.primarySport}
                </AppText>
              </View>

              <AppText style={{ color: 'rgba(255,255,255,0.70)', fontSize: 14, lineHeight: 20 }}>
                {currentUser.bio}
              </AppText>

              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <AppText
                  variant="label"
                  style={{ color: '#FBBF24', letterSpacing: 0.3, fontSize: 12 }}>
                  ★ {currentUser.rating}
                </AppText>
                <Pill label={`${currentUser.reviews} reviews`} tone="contrast" />
                <Pill label={currentUser.autoNotify} tone="contrast" />
                <Pill label="Profile complete" tone="accent" />
              </View>

              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                <SportBadge sport="Padel" />
                <SportBadge sport="Tennis" />
              </View>
            </View>

            <View style={{ gap: 10 }}>
              <ActionButton label="Edit profile" tone="inverse" compact />
              <ActionButton label="Share" tone="inverse" compact />
            </View>
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Stats grid */}
      <Reveal delay={60}>
        <SurfaceCard tone="accent">
          <SectionHeading
            eyebrow="Stats tracker"
            title="Your performance over time"
            subtitle="Win-loss history, streaks, and rivalries."
          />
          <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
            {performanceStats.map((stat) => (
              <View
                key={stat.label}
                style={{
                  flexGrow: 1,
                  minWidth: 110,
                  padding: 14,
                  borderRadius: 14,
                  backgroundColor: 'rgba(255,255,255,0.54)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.70)',
                  gap: 4,
                  alignItems: 'center',
                }}>
                <AppText variant="metric">{stat.value}</AppText>
                <AppText tone="muted" variant="caption">
                  {stat.label}
                </AppText>
              </View>
            ))}
          </View>

          <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
            <StatBadge icon="🏆" label="Tournament player" />
            <StatBadge icon="🔥" label="6-match streak" />
            <StatBadge icon="⚔️" label="4 active rivals" />
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Availability + usual courts */}
      <View style={{ flexDirection: twoColumn ? 'row' : 'column', gap: 16 }}>
        <Reveal delay={90} style={{ flex: 1 }}>
          <SurfaceCard>
            <SectionHeading
              eyebrow="Availability"
              title="When you can play"
              subtitle="Clear availability reduces dead-end chats."
            />
            <View style={{ gap: 8 }}>
              {profileAvailability.map((slot) => (
                <View
                  key={slot.day}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    borderRadius: 12,
                    backgroundColor: theme.canvas,
                    borderWidth: 1,
                    borderColor: theme.stroke,
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                  }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <View
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: theme.online,
                      }}
                    />
                    <AppText variant="bodyStrong">{slot.day}</AppText>
                  </View>
                  <AppText tone="muted" variant="caption">
                    {slot.window}
                  </AppText>
                </View>
              ))}
            </View>
            <ActionButton label="Update availability" tone="ghost" compact />
          </SurfaceCard>
        </Reveal>

        <Reveal delay={110} style={{ flex: 1 }}>
          <SurfaceCard tone="warm">
            <SectionHeading
              eyebrow="Usual courts"
              title="Where you usually play"
              subtitle="Helps with invite matching and logistics."
            />
            <View style={{ gap: 10 }}>
              {currentUser.usualCourts.map((court, i) => (
                <View
                  key={court}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    padding: 14,
                    borderRadius: 12,
                    backgroundColor: 'rgba(255,255,255,0.52)',
                    borderWidth: 1,
                    borderColor: 'rgba(255,255,255,0.64)',
                  }}>
                  <View
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 10,
                      backgroundColor: theme.warmLight,
                      borderWidth: 1,
                      borderColor: 'rgba(0,0,0,0.06)',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <AppText style={{ fontSize: 16 }}>
                      {i === 0 ? '⭐' : '📍'}
                    </AppText>
                  </View>
                  <AppText variant="bodyStrong" style={{ flex: 1 }}>
                    {court}
                  </AppText>
                </View>
              ))}
            </View>
            <ActionButton label="Add a court" tone="ghost" compact />
          </SurfaceCard>
        </Reveal>
      </View>

      {/* Reviews */}
      <Reveal delay={140}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Reviews"
            title="How other players describe you"
            subtitle="Short reputation cues that close the invite."
            aside={<Pill label={`${currentUser.reviews} total`} tone="gold" />}
          />
          <View style={{ gap: 12 }}>
            {reviewCards.map((review) => (
              <View
                key={review.id}
                style={{
                  padding: 16,
                  borderRadius: 14,
                  backgroundColor: theme.canvasRaised,
                  borderWidth: 1,
                  borderColor: theme.stroke,
                  gap: 10,
                }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <AvatarBadge
                      initials={review.author.slice(0, 2).toUpperCase()}
                      size={36}
                      tone="neutral"
                    />
                    <AppText variant="bodyStrong">{review.author}</AppText>
                  </View>
                  <AppText variant="label" tone="gold" style={{ letterSpacing: 0.5 }}>
                    ★ {review.rating}
                  </AppText>
                </View>
                <AppText variant="caption" tone="muted">{review.body}</AppText>
              </View>
            ))}
          </View>
          <ActionButton label="See all reviews" tone="secondary" />
        </SurfaceCard>
      </Reveal>
    </ScreenShell>
  );
}

function StatBadge({ icon, label }: { icon: string; label: string }) {
  const theme = useSportmateTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 999,
        backgroundColor: 'rgba(255,255,255,0.54)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.70)',
      }}>
      <AppText style={{ fontSize: 13 }}>{icon}</AppText>
      <AppText variant="label" tone="accent" style={{ letterSpacing: 0.3 }}>
        {label}
      </AppText>
    </View>
  );
}
