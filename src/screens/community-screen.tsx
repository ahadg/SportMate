import { View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SectionHeading } from '@/components/sportmate/section-heading';
import { SurfaceCard } from '@/components/sportmate/surface-card';
import { useSportmateTheme } from '@/constants/sportmate-theme';
import { coaches, gearListings, reviewCards, spaces } from '@/data/mock-data';

export function CommunityScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const twoColumn = width >= 980;

  return (
    <ScreenShell>
      {/* Header */}
      <Reveal delay={30}>
        <SurfaceCard tone="contrast">
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <View style={{ gap: 4, flex: 1 }}>
              <AppText variant="headline" tone="inverse">
                Your community layer
              </AppText>
              <AppText
                variant="caption"
                style={{ color: 'rgba(255,255,255,0.55)' }}>
                Groups, chats, coaching, gear, and reviews — all in one place.
              </AppText>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Pill label="5 active chats" tone="contrast" />
              <Pill label="3 invites" tone="accent" />
            </View>
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Spaces */}
      <Reveal delay={60}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Personal spaces"
            title="Group chats with match context"
            subtitle="Pre-game planning, private invites, and neighborhood crews."
            aside={<Pill label={`${spaces.length} groups`} tone="neutral" />}
          />
          <View style={{ gap: 10 }}>
            {spaces.map((space) => (
              <SpaceCard key={space.id} space={space} screenWidth={width} />
            ))}
            <ActionButton label="Create a new group" tone="secondary" />
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Coaching + Reviews */}
      <View style={{ flexDirection: twoColumn ? 'row' : 'column', gap: 16 }}>
        <Reveal delay={90} style={{ flex: 1 }}>
          <SurfaceCard tone="accent">
            <SectionHeading
              eyebrow="Coaching hub"
              title="Book a coach"
              subtitle="Coaches list themselves and open bookable slots."
            />
            <View style={{ gap: 12 }}>
              {coaches.map((coach) => (
                <CoachCard key={coach.id} coach={coach} />
              ))}
            </View>
          </SurfaceCard>
        </Reveal>

        <Reveal delay={110} style={{ flex: 1 }}>
          <SurfaceCard>
            <SectionHeading
              eyebrow="Player reviews"
              title="Reliability & sportsmanship"
              subtitle="Ratings that reward the things that make community games work."
            />
            <View style={{ gap: 12 }}>
              {reviewCards.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </View>
          </SurfaceCard>
        </Reveal>
      </View>

      {/* Gear Marketplace */}
      <Reveal delay={140}>
        <SurfaceCard tone="warm">
          <SectionHeading
            eyebrow="Gear marketplace"
            title="Buy and sell within your community"
            subtitle="Trusted sellers you already know from the court."
            aside={<Pill label="12 listings" tone="neutral" />}
          />
          <View
            style={{
              flexDirection: width >= 640 ? 'row' : 'column',
              gap: 12,
              flexWrap: 'wrap',
            }}>
            {gearListings.map((listing) => (
              <GearCard key={listing.id} listing={listing} />
            ))}
          </View>
          <ActionButton label="Post your gear" tone="primary" />
        </SurfaceCard>
      </Reveal>

      {/* Expat onboarding */}
      <Reveal delay={160}>
        <View
          style={{
            borderRadius: 20,
            borderCurve: 'continuous',
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: theme.stroke,
            backgroundColor: theme.panel,
            padding: 18,
            gap: 14,
          }}>
          <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                backgroundColor: theme.goldLight,
                borderWidth: 1,
                borderColor: theme.stroke,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <AppText style={{ fontSize: 26 }}>🌍</AppText>
            </View>
            <View style={{ flex: 1, gap: 3 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <AppText variant="title">New to Dubai?</AppText>
                <Pill label="Expat flow" tone="gold" />
              </View>
              <AppText tone="muted" variant="caption">
                Find players near your area in under 2 minutes. Choose sport, level, and neighborhood — we handle the rest.
              </AppText>
            </View>
          </View>
          <ActionButton label="Start expat onboarding" tone="primary" />
        </View>
      </Reveal>
    </ScreenShell>
  );
}

function SpaceCard({
  space,
  screenWidth,
}: {
  space: (typeof spaces)[number];
  screenWidth: number;
}) {
  const theme = useSportmateTheme();

  return (
    <View
      style={{
        borderRadius: 14,
        borderWidth: 1,
        borderColor: theme.stroke,
        backgroundColor: theme.canvasRaised,
        padding: 14,
        gap: 8,
      }}>
      <View
        style={{
          flexDirection: screenWidth >= 580 ? 'row' : 'column',
          justifyContent: 'space-between',
          gap: 8,
          alignItems: screenWidth >= 580 ? 'center' : 'stretch',
        }}>
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="bodyStrong">{space.name}</AppText>
          <AppText tone="muted" variant="caption">
            {space.members} members · {space.activity}
          </AppText>
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pill label="Private" tone="neutral" />
          <ActionButton label="Open" tone="secondary" compact />
        </View>
      </View>
      <AppText variant="caption" tone="muted">{space.note}</AppText>
    </View>
  );
}

function CoachCard({ coach }: { coach: (typeof coaches)[number] }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 12,
        alignItems: 'flex-start',
        padding: 14,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.46)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.70)',
      }}>
      <AvatarBadge initials={coach.initials} tone="accent" showOnline />
      <View style={{ flex: 1, gap: 4 }}>
        <AppText variant="bodyStrong">{coach.name}</AppText>
        <AppText tone="muted" variant="caption">
          {coach.specialty}
        </AppText>
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <AppText variant="bodyStrong" tone="accent">
            {coach.price}
          </AppText>
          <AppText tone="muted" variant="caption">
            Next: {coach.nextSlot}
          </AppText>
        </View>
        <ActionButton label="Book session" tone="primary" compact />
      </View>
    </View>
  );
}

function ReviewCard({ review }: { review: (typeof reviewCards)[number] }) {
  const theme = useSportmateTheme();
  const stars = parseFloat(review.rating);

  return (
    <View
      style={{
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: theme.stroke,
        backgroundColor: theme.canvasRaised,
        gap: 8,
      }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <AvatarBadge initials={review.author.slice(0, 2).toUpperCase()} size={32} tone="neutral" />
          <AppText variant="bodyStrong">{review.author}</AppText>
        </View>
        <AppText variant="label" tone="gold" style={{ letterSpacing: 0.5 }}>
          {'★'.repeat(Math.round(stars))} {review.rating}
        </AppText>
      </View>
      <AppText variant="caption" tone="muted">{review.body}</AppText>
    </View>
  );
}

function GearCard({ listing }: { listing: (typeof gearListings)[number] }) {
  const theme = useSportmateTheme();

  return (
    <View
      style={{
        flex: 1,
        minWidth: 200,
        padding: 14,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.44)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.60)',
        gap: 8,
      }}>
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <Pill label={listing.condition} tone="neutral" />
        <Pill label={listing.price} tone="solid" />
      </View>
      <AppText variant="bodyStrong">{listing.title}</AppText>
      <AppText tone="muted" variant="caption">
        {listing.seller} · {listing.zone}
      </AppText>
      <ActionButton label="View listing" tone="ghost" compact />
    </View>
  );
}
