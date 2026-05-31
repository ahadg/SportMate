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
  const twoCol = width >= 900;

  return (
    <ScreenShell>

      {/* ── Tonight's booking ── */}
      <Reveal delay={20}>
        <SurfaceCard tone="hero">
          <View style={{ gap: 16 }}>
            <View style={{ gap: 4 }}>
              <AppText
                variant="eyebrow"
                style={{ color: 'rgba(255,255,255,0.50)', letterSpacing: 1.2 }}>
                Tonight · 7:30 PM
              </AppText>
              <AppText variant="headline" tone="inverse">
                Portside Padel
              </AppText>
              <AppText style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14 }}>
                Court 3 · Dubai Marina
              </AppText>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ flexDirection: 'row', gap: -8 }}>
                {players.slice(0, 3).map((p, i) => (
                  <View key={p.id} style={{ marginLeft: i > 0 ? -10 : 0, zIndex: 3 - i }}>
                    <AvatarBadge initials={p.initials} size={36} heroMode showOnline={i < 2} />
                  </View>
                ))}
              </View>
              <AppText style={{ color: 'rgba(255,255,255,0.60)', fontSize: 13 }}>
                3 of 4 players confirmed
              </AppText>
              <Pill label="3 / 4" tone="inverse" />
            </View>

            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <Pill label="AED 55 / player" tone="sunken" />
              <Pill label="Split enabled" tone="sunken" />
              <Pill label="Need 1 more" tone="urgent" />
            </View>

            <View style={{ flexDirection: 'row', gap: 10 }}>
              <ActionButton label="View booking" tone="inverse" />
              <ActionButton label="Invite player" tone="dark" />
            </View>
          </View>
        </SurfaceCard>
      </Reveal>

      {/* ── Urgent fill alert ── */}
      <Reveal delay={50}>
        <SurfaceCard tone="urgent">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                backgroundColor: theme.urgent,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <AppText
                style={{ color: '#fff', fontSize: 18, fontWeight: '700', lineHeight: 22 }}>
                !
              </AppText>
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <AppText variant="bodyStrong" tone="urgent">
                Need a 4th — Portside Padel
              </AppText>
              <AppText variant="caption" tone="muted">
                Ryan + 2 players · Tonight 7:30 PM · Marina · 53 min left
              </AppText>
            </View>
            <ActionButton label="Join" tone="urgent" compact />
          </View>
        </SurfaceCard>
      </Reveal>

      {/* ── Quick actions 2×2 ── */}
      <Reveal delay={80}>
        <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
          {[
            { label: 'Book a court', sub: `${featuredCourts[0]?.openSlots ?? '4 open tonight'}`, tone: 'primary' as const },
            { label: 'Join a match', sub: '8 open games tonight', tone: 'secondary' as const },
            { label: 'Find a coach', sub: `Next: ${coaches[0]?.nextSlot ?? 'Today 6 PM'}`, tone: 'ghost' as const },
            { label: 'Gear market', sub: '12 items nearby', tone: 'ghost' as const },
          ].map((a) => (
            <View
              key={a.label}
              style={{
                flexGrow: 1,
                minWidth: 160,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: theme.border,
                backgroundColor: theme.surface,
                paddingHorizontal: 16,
                paddingVertical: 14,
                gap: 4,
                boxShadow: theme.shadow,
              }}>
              <AppText variant="bodyStrong">{a.label}</AppText>
              <AppText variant="caption" tone="muted">{a.sub}</AppText>
            </View>
          ))}
        </View>
      </Reveal>

      {/* ── Open matches ── */}
      <Reveal delay={110}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Open matches"
            title="Join a game tonight"
            aside={<Pill label="8 live" tone="solid" />}
          />
          <View style={{ gap: 1, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: theme.border }}>
            {players.slice(0, 3).map((player, i) => (
              <MatchRow
                key={player.id}
                player={player}
                last={i === players.slice(0, 3).length - 1}
              />
            ))}
          </View>
          <ActionButton label="See all matches" tone="secondary" fullWidth />
        </SurfaceCard>
      </Reveal>

      {/* ── Courts + Tournaments ── */}
      <View style={{ flexDirection: twoCol ? 'row' : 'column', gap: 16 }}>
        <Reveal delay={140} style={{ flex: 1 }}>
          <SurfaceCard>
            <SectionHeading eyebrow="Nearby courts" title="Best options now" />
            <View style={{ gap: 10 }}>
              {featuredCourts.map((court) => (
                <CourtRow key={court.id} court={court} />
              ))}
            </View>
          </SurfaceCard>
        </Reveal>

        <Reveal delay={160} style={{ flex: 1 }}>
          <SurfaceCard>
            <SectionHeading eyebrow="Tournaments" title="Competitive play" />
            <View style={{ gap: 10 }}>
              {tournaments.map((event) => (
                <TournamentRow key={event.id} event={event} />
              ))}
            </View>
          </SurfaceCard>
        </Reveal>
      </View>

      {/* ── Coaching ── */}
      <Reveal delay={180}>
        <SurfaceCard>
          <SectionHeading eyebrow="Coaching hub" title="Book a session" />
          <View style={{ gap: 10 }}>
            {coaches.map((coach) => (
              <CoachRow key={coach.id} coach={coach} />
            ))}
          </View>
        </SurfaceCard>
      </Reveal>
    </ScreenShell>
  );
}

function MatchRow({
  player,
  last,
}: {
  player: (typeof players)[number];
  last: boolean;
}) {
  const theme = useSportmateTheme();
  const isOnline =
    player.arrivalStatus.includes('now') ||
    player.arrivalStatus.includes('Reached') ||
    player.arrivalStatus.includes('Warm-up');

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        backgroundColor: theme.surface,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: theme.border,
      }}>
      <AvatarBadge initials={player.initials} size={42} showOnline={isOnline} />
      <View style={{ flex: 1, gap: 3 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <AppText variant="bodyStrong">{player.name}</AppText>
          <SportBadge sport={player.sport} small />
        </View>
        <AppText variant="caption" tone="muted">
          {player.level} · {player.zone} · {player.distanceKm} km
        </AppText>
      </View>
      <View style={{ alignItems: 'flex-end', gap: 6 }}>
        <AppText
          variant="caption"
          style={{ color: theme.gold, fontWeight: '600' }}>
          ★ {player.rating.toFixed(1)}
        </AppText>
        <ActionButton label="Invite" tone="secondary" compact />
      </View>
    </View>
  );
}

function CourtRow({ court }: { court: (typeof featuredCourts)[number] }) {
  const theme = useSportmateTheme();
  return (
    <View
      style={{
        borderRadius: 12,
        borderWidth: 1,
        borderColor: theme.border,
        backgroundColor: theme.surfaceRaised,
        padding: 14,
        gap: 8,
      }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="bodyStrong">{court.name}</AppText>
          <AppText variant="caption" tone="muted">{court.area}</AppText>
        </View>
        <AppText variant="bodyStrong" tone="accent">{court.price}</AppText>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: theme.online }} />
        <AppText variant="caption" tone="muted">{court.openSlots}</AppText>
      </View>
    </View>
  );
}

function TournamentRow({ event }: { event: (typeof tournaments)[number] }) {
  const theme = useSportmateTheme();
  return (
    <View
      style={{
        borderRadius: 12,
        borderWidth: 1,
        borderColor: theme.border,
        backgroundColor: theme.surfaceRaised,
        padding: 14,
        gap: 8,
      }}>
      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
        <SportBadge sport={event.sport as 'Padel' | 'Tennis'} small />
        <Pill label={event.fee} tone="gold" />
      </View>
      <AppText variant="bodyStrong">{event.title}</AppText>
      <AppText variant="caption" tone="muted">{event.host} · {event.date}</AppText>
      <ActionButton label="Register" tone="secondary" compact />
    </View>
  );
}

function CoachRow({ coach }: { coach: (typeof coaches)[number] }) {
  const theme = useSportmateTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: theme.border,
        backgroundColor: theme.surfaceRaised,
        padding: 14,
      }}>
      <AvatarBadge initials={coach.initials} size={44} showOnline />
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="bodyStrong">{coach.name}</AppText>
        <AppText variant="caption" tone="muted">{coach.specialty}</AppText>
      </View>
      <View style={{ alignItems: 'flex-end', gap: 6 }}>
        <AppText variant="bodyStrong" tone="accent">{coach.price}</AppText>
        <ActionButton label="Book" tone="primary" compact />
      </View>
    </View>
  );
}
