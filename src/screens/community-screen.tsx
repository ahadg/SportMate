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
  const twoCol = width >= 900;

  return (
    <ScreenShell>
      {/* Hero */}
      <Reveal delay={20}>
        <SurfaceCard tone="hero">
          <SectionHeading
            eyebrow="Your community"
            title="Groups, coaches, gear & reviews"
            subtitle="Everything that keeps your game social and progressing."
            inverse
            aside={
              <View style={{ gap: 6 }}>
                <Pill label="5 active chats" tone="inverse" />
                <Pill label="3 invites" tone="accent" />
              </View>
            }
          />
        </SurfaceCard>
      </Reveal>

      {/* Spaces */}
      <Reveal delay={50}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Spaces"
            title="Group chats with match context"
            aside={<Pill label={`${spaces.length} groups`} tone="default" />}
          />
          <View style={{ gap: 1, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: theme.border }}>
            {spaces.map((space, i) => (
              <View
                key={space.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  paddingHorizontal: 14,
                  paddingVertical: 13,
                  backgroundColor: theme.surface,
                  borderBottomWidth: i < spaces.length - 1 ? 1 : 0,
                  borderBottomColor: theme.border,
                }}>
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: theme.accentSurface,
                    borderWidth: 1,
                    borderColor: theme.border,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <AppText
                    variant="title"
                    tone="accent"
                    style={{ fontSize: 18, lineHeight: 22 }}>
                    {space.name.charAt(0)}
                  </AppText>
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <AppText variant="bodyStrong">{space.name}</AppText>
                  <AppText variant="caption" tone="muted">
                    {space.members} members · {space.activity}
                  </AppText>
                </View>
                <ActionButton label="Open" tone="secondary" compact />
              </View>
            ))}
          </View>
          <ActionButton label="Create a new space" tone="ghost" fullWidth />
        </SurfaceCard>
      </Reveal>

      {/* Coaching + Reviews */}
      <View style={{ flexDirection: twoCol ? 'row' : 'column', gap: 16 }}>
        <Reveal delay={80} style={{ flex: 1 }}>
          <SurfaceCard tone="accent">
            <SectionHeading eyebrow="Coaching hub" title="Book a coach" />
            <View style={{ gap: 10 }}>
              {coaches.map((coach) => (
                <View
                  key={coach.id}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    padding: 14,
                    borderRadius: 12,
                    backgroundColor: 'rgba(255,255,255,0.55)',
                  }}>
                  <AvatarBadge initials={coach.initials} size={44} showOnline />
                  <View style={{ flex: 1, gap: 2 }}>
                    <AppText variant="bodyStrong">{coach.name}</AppText>
                    <AppText variant="caption" tone="muted">{coach.specialty}</AppText>
                    <AppText variant="caption" tone="accent">{coach.price}</AppText>
                  </View>
                  <View style={{ gap: 6, alignItems: 'flex-end' }}>
                    <AppText variant="caption" tone="muted">{coach.nextSlot}</AppText>
                    <ActionButton label="Book" tone="primary" compact />
                  </View>
                </View>
              ))}
            </View>
          </SurfaceCard>
        </Reveal>

        <Reveal delay={100} style={{ flex: 1 }}>
          <SurfaceCard>
            <SectionHeading eyebrow="Reviews" title="Player reputation" />
            <View style={{ gap: 10 }}>
              {reviewCards.map((review) => (
                <View
                  key={review.id}
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: theme.border,
                    backgroundColor: theme.surfaceRaised,
                    gap: 8,
                  }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <AvatarBadge initials={review.author.slice(0, 2).toUpperCase()} size={32} />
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
          </SurfaceCard>
        </Reveal>
      </View>

      {/* Gear marketplace */}
      <Reveal delay={120}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Gear marketplace"
            title="Buy and sell within your community"
            subtitle="Trusted sellers from your court network."
            aside={<Pill label="12 listings" tone="default" />}
          />
          <View style={{ flexDirection: width >= 600 ? 'row' : 'column', gap: 10 }}>
            {gearListings.map((listing) => (
              <View
                key={listing.id}
                style={{
                  flex: 1,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: theme.border,
                  backgroundColor: theme.surfaceRaised,
                  padding: 14,
                  gap: 8,
                }}>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Pill label={listing.condition} tone="default" />
                  <Pill label={listing.price} tone="solid" />
                </View>
                <AppText variant="bodyStrong">{listing.title}</AppText>
                <AppText variant="caption" tone="muted">
                  {listing.seller} · {listing.zone}
                </AppText>
                <ActionButton label="View listing" tone="ghost" compact />
              </View>
            ))}
          </View>
          <ActionButton label="Post your gear" tone="secondary" fullWidth />
        </SurfaceCard>
      </Reveal>

      {/* Expat onboarding */}
      <Reveal delay={140}>
        <SurfaceCard tone="warm">
          <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                backgroundColor: 'rgba(255,255,255,0.40)',
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.50)',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <AppText tone="warm" style={{ fontSize: 26, lineHeight: 30 }}>
                ✈
              </AppText>
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <AppText variant="title">New to Dubai?</AppText>
                <Pill label="Expat flow" tone="warm" />
              </View>
              <AppText variant="caption" tone="muted">
                Find players near you in under 2 minutes. Sport, level, neighborhood — we handle the rest.
              </AppText>
            </View>
          </View>
          <ActionButton label="Start expat onboarding" tone="primary" fullWidth />
        </SurfaceCard>
      </Reveal>
    </ScreenShell>
  );
}
