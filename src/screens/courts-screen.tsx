import { View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { RadarMap } from '@/components/sportmate/radar-map';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SectionHeading } from '@/components/sportmate/section-heading';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { SurfaceCard } from '@/components/sportmate/surface-card';
import { useSportmateTheme } from '@/constants/sportmate-theme';
import { featuredCourts, players, tournaments } from '@/data/mock-data';

export function CourtsScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const twoColumn = width >= 980;

  const courtMarkers = featuredCourts.map((court, index) => ({
    id: court.id,
    x: court.markerX,
    y: court.markerY,
    label: court.name,
    meta: index === 0 ? 'Players arriving now' : court.openSlots,
    state: index === 0 ? ('arrived' as const) : index === 1 ? ('moving' as const) : ('new' as const),
  }));

  return (
    <ScreenShell>
      {/* Header */}
      <Reveal delay={30}>
        <SurfaceCard tone="accent">
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <View style={{ gap: 4 }}>
              <AppText variant="eyebrow" tone="accent">
                Dubai · 18 courts active
              </AppText>
              <AppText variant="headline">Book courts & venues</AppText>
              <AppText tone="muted" variant="caption">
                Live availability, arrival tracking, and in-app tournament registration.
              </AppText>
            </View>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: theme.accentLight,
                borderWidth: 1,
                borderColor: theme.ring,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <AppText style={{ fontSize: 28 }}>🎾</AppText>
            </View>
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Map + venue portal */}
      <View style={{ flexDirection: twoColumn ? 'row' : 'column', gap: 16 }}>
        <Reveal delay={70} style={{ flex: 1.4 }}>
          <RadarMap
            title="Live court map"
            subtitle="District view to exact club pins. See when your crew has arrived."
            markers={courtMarkers}
          />
        </Reveal>

        <Reveal delay={100} style={{ flex: 1 }}>
          <SurfaceCard style={{ flex: 1, gap: 14 }}>
            <SectionHeading
              eyebrow="Venue portal"
              title="What clubs can manage"
            />
            <View style={{ gap: 10 }}>
              <VenueFeature
                icon="📋"
                title="Availability boards"
                detail="Publish open courts, coach lanes, and flash discounts live."
              />
              <VenueFeature
                icon="🏆"
                title="Tournament posts"
                detail="Promote draws, collect payment, and manage waitlists in-app."
              />
              <VenueFeature
                icon="📍"
                title="Arrival verification"
                detail="Match hosts see when players are on-site — no more chasing chats."
              />
              <VenueFeature
                icon="💳"
                title="Split payments"
                detail="Automatic cost splits between confirmed players."
              />
            </View>
            <ActionButton label="Register your court" tone="primary" />
          </SurfaceCard>
        </Reveal>
      </View>

      {/* Featured courts */}
      <Reveal delay={140}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Featured courts"
            title="Where players usually play"
            subtitle="Usual court data feeds the player radar and improves invite matching."
            aside={<Pill label="18 nearby" tone="solid" />}
          />
          <View style={{ gap: 12 }}>
            {featuredCourts.map((court, index) => (
              <CourtCard
                key={court.id}
                court={court}
                isHot={index === 0}
                screenWidth={width}
              />
            ))}
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Tournaments */}
      <Reveal delay={170}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Tournaments"
            title="Register and pay without leaving the flow"
            subtitle="Clubs publish events, players register, and the venue keeps the bracket moving."
          />
          <View style={{ gap: 12 }}>
            {tournaments.map((event) => (
              <View
                key={event.id}
                style={{
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: theme.stroke,
                  backgroundColor: theme.canvasRaised,
                  padding: 16,
                  gap: 10,
                }}>
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <SportBadge sport={event.sport as 'Padel' | 'Tennis'} />
                  <Pill label={event.fee} tone="gold" />
                  <Pill label={event.date} tone="neutral" />
                </View>
                <AppText variant="title">{event.title}</AppText>
                <AppText tone="muted" variant="caption">
                  {event.host}
                </AppText>
                <AppText tone="muted" variant="caption">
                  {event.note}
                </AppText>
                <ActionButton label="Register & pay in-app" tone="primary" compact />
              </View>
            ))}
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Arrival snapshot */}
      <Reveal delay={200}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Arrival tracker"
            title="Players en route tonight"
          />
          <View style={{ gap: 10 }}>
            {players.slice(0, 3).map((player) => {
              const isOnsite =
                player.arrivalStatus.includes('Reached') ||
                player.arrivalStatus.includes('now') ||
                player.arrivalStatus.includes('Warm-up');

              return (
                <View
                  key={player.id}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    padding: 14,
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: theme.stroke,
                    backgroundColor: theme.canvasRaised,
                  }}>
                  <View
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: isOnsite ? theme.online : theme.warm,
                    }}
                  />
                  <View style={{ flex: 1 }}>
                    <AppText variant="bodyStrong">{player.name}</AppText>
                    <AppText tone="muted" variant="caption">
                      {player.arrivalStatus}
                    </AppText>
                  </View>
                  <AppText tone="muted" variant="caption">
                    {player.usualCourt.split(',')[0]}
                  </AppText>
                </View>
              );
            })}
          </View>
        </SurfaceCard>
      </Reveal>
    </ScreenShell>
  );
}

function CourtCard({
  court,
  isHot,
  screenWidth,
}: {
  court: (typeof featuredCourts)[number];
  isHot: boolean;
  screenWidth: number;
}) {
  const theme = useSportmateTheme();

  return (
    <View
      style={{
        borderRadius: 16,
        borderWidth: 1,
        borderColor: isHot ? theme.ring : theme.stroke,
        backgroundColor: isHot ? theme.panelAccent : theme.canvasRaised,
        padding: 16,
        gap: 10,
      }}>
      <View
        style={{
          flexDirection: screenWidth >= 580 ? 'row' : 'column',
          justifyContent: 'space-between',
          gap: 10,
          alignItems: screenWidth >= 580 ? 'flex-start' : 'stretch',
        }}>
        <View style={{ flex: 1, gap: 3 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <AppText variant="title">{court.name}</AppText>
            {isHot && <Pill label="Hot now" tone="solid" />}
          </View>
          <AppText tone="muted" variant="caption">
            {court.area}
          </AppText>
        </View>
        <AppText variant="bodyStrong" tone="accent">
          {court.price}
        </AppText>
      </View>

      <AppText tone="muted" variant="caption">
        {court.vibe}
      </AppText>

      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
        <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: theme.online }} />
        <AppText tone="muted" variant="caption">{court.openSlots}</AppText>
      </View>

      <ActionButton label="Book now" tone={isHot ? 'primary' : 'secondary'} compact />
    </View>
  );
}

function VenueFeature({ icon, title, detail }: { icon: string; title: string; detail: string }) {
  const theme = useSportmateTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 12,
        alignItems: 'flex-start',
        padding: 12,
        borderRadius: 12,
        backgroundColor: theme.canvas,
        borderWidth: 1,
        borderColor: theme.stroke,
      }}>
      <AppText style={{ fontSize: 18 }}>{icon}</AppText>
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="bodyStrong">{title}</AppText>
        <AppText tone="muted" variant="caption">{detail}</AppText>
      </View>
    </View>
  );
}
