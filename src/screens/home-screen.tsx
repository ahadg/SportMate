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
import { coaches, featuredCourts, players, tournaments } from '@/data/mock-data';

export function HomeScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const twoCol = width >= 980;

  return (
    <ScreenShell>
      {/* Urgent last-minute alert */}
      <Reveal delay={20}>
        <SurfaceCard tone="urgent">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: theme.urgent,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <AppText style={{ fontSize: 22 }}>⚡</AppText>
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <AppText variant="bodyStrong" tone="alert">
                  Need a 4th — Portside Padel
                </AppText>
                <Pill label="53 min left" tone="urgent" />
              </View>
              <AppText variant="caption" tone="muted">
                Ryan, Aisha + 1 looking for a padel partner tonight at 7:30 PM · Marina
              </AppText>
            </View>
            <ActionButton label="Join" tone="urgent" compact />
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Sport selector */}
      <Reveal delay={50}>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {(['Padel', 'Pickle', 'Tennis'] as const).map((sport) => (
            <SportBadge key={sport} sport={sport} />
          ))}
          <Pill label="All sports" tone="neutral" />
        </View>
      </Reveal>

      {/* Next booking + quick actions */}
      <View style={{ flexDirection: twoCol ? 'row' : 'column', gap: 16 }}>
        <Reveal delay={80} style={{ flex: 1.2 }}>
          <SurfaceCard tone="contrast" style={{ gap: 16 }}>
            <View style={{ gap: 4 }}>
              <AppText variant="eyebrow" style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: 1 }}>
                NEXT BOOKING
              </AppText>
              <AppText variant="headline" tone="inverse">
                Tonight · 7:30 PM
              </AppText>
              <AppText tone="muted" variant="caption" style={{ color: 'rgba(255,255,255,0.55)' }}>
                Portside Padel · Court 3 · Dubai Marina
              </AppText>
            </View>

            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
              {players.slice(0, 3).map((p) => (
                <AvatarBadge key={p.id} initials={p.initials} size={38} tone="contrast" />
              ))}
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  backgroundColor: 'rgba(255,255,255,0.10)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.14)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <AppText tone="inverse" variant="label">
                  +1
                </AppText>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              <Pill label="AED 55 / player" tone="contrast" />
              <Pill label="Split ready" tone="contrast" />
              <Pill label="ETA on" tone="contrast" />
            </View>

            <ActionButton label="View booking" tone="inverse" />
          </SurfaceCard>
        </Reveal>

        <Reveal delay={100} style={{ flex: 1 }}>
          <View style={{ gap: 10, flex: 1 }}>
            <QuickAction
              icon="📅"
              title="Book a court"
              detail={`${featuredCourts[0]?.openSlots ?? '4 slots open'}`}
              tone="default"
            />
            <QuickAction
              icon="🤝"
              title="Join a match"
              detail="8 open games tonight"
              tone="accent"
            />
            <QuickAction
              icon="🏫"
              title="Find a coach"
              detail={`Next: ${coaches[0]?.nextSlot ?? 'Today 6 PM'}`}
              tone="warm"
            />
            <QuickAction
              icon="🛒"
              title="Gear marketplace"
              detail="12 items near you"
              tone="default"
            />
          </View>
        </Reveal>
      </View>

      {/* Open matches */}
      <Reveal delay={130}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Open matches"
            title="Games you can join tonight"
            subtitle="Public matches and fast-fill sessions near your area."
            aside={<Pill label="8 live" tone="solid" />}
          />
          <View style={{ gap: 10 }}>
            {players.slice(0, 3).map((player) => (
              <MatchCard key={player.id} player={player} />
            ))}
          </View>
          <ActionButton label="See all matches" tone="secondary" />
        </SurfaceCard>
      </Reveal>

      <View style={{ flexDirection: twoCol ? 'row' : 'column', gap: 16 }}>
        {/* Courts */}
        <Reveal delay={160} style={{ flex: 1 }}>
          <SurfaceCard tone="accent">
            <SectionHeading
              eyebrow="Nearby courts"
              title="Best options right now"
            />
            <View style={{ gap: 10 }}>
              {featuredCourts.map((court) => (
                <CourtRow
                  key={court.id}
                  name={court.name}
                  area={court.area}
                  price={court.price}
                  slots={court.openSlots}
                />
              ))}
            </View>
          </SurfaceCard>
        </Reveal>

        {/* Tournaments */}
        <Reveal delay={180} style={{ flex: 1 }}>
          <SurfaceCard>
            <SectionHeading
              eyebrow="Tournaments"
              title="Competitive play this week"
            />
            <View style={{ gap: 10 }}>
              {tournaments.map((event) => (
                <View
                  key={event.id}
                  style={{
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: theme.stroke,
                    backgroundColor: theme.canvasRaised,
                    padding: 14,
                    gap: 8,
                  }}>
                  <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                    <SportBadge sport={event.sport as 'Padel' | 'Tennis'} />
                    <Pill label={event.fee} tone="gold" />
                  </View>
                  <AppText variant="bodyStrong">{event.title}</AppText>
                  <AppText tone="muted" variant="caption">
                    {event.host} · {event.date}
                  </AppText>
                  <ActionButton label="Register" tone="secondary" compact />
                </View>
              ))}
            </View>
          </SurfaceCard>
        </Reveal>
      </View>

      {/* Coaching */}
      <Reveal delay={210}>
        <SurfaceCard tone="warm">
          <SectionHeading
            eyebrow="Coaching hub"
            title="Book a session this week"
            subtitle="Professional coaches with live availability."
          />
          <View style={{ gap: 10 }}>
            {coaches.map((coach) => (
              <View
                key={coach.id}
                style={{
                  flexDirection: 'row',
                  gap: 12,
                  alignItems: 'center',
                  borderRadius: 14,
                  backgroundColor: 'rgba(255,255,255,0.50)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.60)',
                  padding: 14,
                }}>
                <AvatarBadge initials={coach.initials} tone="warm" />
                <View style={{ flex: 1, gap: 2 }}>
                  <AppText variant="bodyStrong">{coach.name}</AppText>
                  <AppText tone="muted" variant="caption">
                    {coach.specialty}
                  </AppText>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 8 }}>
                  <AppText variant="bodyStrong" tone="warm">
                    {coach.price}
                  </AppText>
                  <ActionButton label="Book" tone="primary" compact />
                </View>
              </View>
            ))}
          </View>
        </SurfaceCard>
      </Reveal>
    </ScreenShell>
  );
}

function QuickAction({
  icon,
  title,
  detail,
  tone,
}: {
  icon: string;
  title: string;
  detail: string;
  tone: 'default' | 'accent' | 'warm';
}) {
  const theme = useSportmateTheme();

  return (
    <View
      style={{
        flex: 1,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: theme.stroke,
        backgroundColor: theme.panel,
        paddingHorizontal: 14,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}>
      <AppText style={{ fontSize: 22 }}>{icon}</AppText>
      <View style={{ flex: 1, gap: 1 }}>
        <AppText variant="bodyStrong">{title}</AppText>
        <AppText tone="muted" variant="caption">
          {detail}
        </AppText>
      </View>
      <AppText tone="muted" style={{ fontSize: 16 }}>›</AppText>
    </View>
  );
}

function MatchCard({ player }: { player: (typeof players)[number] }) {
  const theme = useSportmateTheme();

  return (
    <View
      style={{
        borderRadius: 14,
        borderWidth: 1,
        borderColor: theme.stroke,
        backgroundColor: theme.canvasRaised,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}>
      <AvatarBadge
        initials={player.initials}
        tone={player.isNew ? 'urgent' : 'accent'}
        showOnline={player.arrivalStatus.includes('now') || player.arrivalStatus.includes('Reached')}
      />
      <View style={{ flex: 1, gap: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <AppText variant="bodyStrong">{player.name}</AppText>
          <SportBadge sport={player.sport} />
        </View>
        <AppText tone="muted" variant="caption">
          {player.level} · {player.zone} · {player.distanceKm} km away
        </AppText>
      </View>
      <View style={{ alignItems: 'flex-end', gap: 6 }}>
        <AppText variant="label" tone="accent" style={{ letterSpacing: 0.3 }}>
          ★ {player.rating.toFixed(1)}
        </AppText>
        <ActionButton label="Invite" tone="secondary" compact />
      </View>
    </View>
  );
}

function CourtRow({
  name,
  area,
  price,
  slots,
}: {
  name: string;
  area: string;
  price: string;
  slots: string;
}) {
  const theme = useSportmateTheme();

  return (
    <View
      style={{
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.68)',
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.04)',
        padding: 14,
        gap: 8,
      }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
        <View style={{ flex: 1, gap: 1 }}>
          <AppText variant="bodyStrong">{name}</AppText>
          <AppText tone="muted" variant="caption">
            {area}
          </AppText>
        </View>
        <AppText variant="bodyStrong" tone="accent">
          {price}
        </AppText>
      </View>
      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
        <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: theme.online }} />
        <AppText tone="muted" variant="caption">{slots}</AppText>
      </View>
    </View>
  );
}
