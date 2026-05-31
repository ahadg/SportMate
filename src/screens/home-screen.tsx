import { Platform, View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SectionHeading } from '@/components/sportmate/section-heading';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { SurfaceCard } from '@/components/sportmate/surface-card';
import { CourtGradients, useSportmateTheme } from '@/constants/sportmate-theme';
import { coaches, featuredCourts, players, tournaments } from '@/data/mock-data';

const gradientStyle = (i: number): object =>
  Platform.select({
    web: { backgroundImage: CourtGradients[i % CourtGradients.length]!.web },
    default: { backgroundColor: CourtGradients[i % CourtGradients.length]!.solid },
  }) as object;

export function HomeScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const twoCol = width >= 900;

  return (
    <ScreenShell>

      {/* ── Tonight's booking hero ── */}
      <Reveal delay={20}>
        <View
          style={[
            {
              borderRadius: 20,
              borderCurve: 'continuous',
              overflow: 'hidden',
              boxShadow: '0 8px 32px rgba(0,0,0,0.30)',
            },
            gradientStyle(0),
          ]}>
          {/* Decorative orb */}
          <View
            style={{
              position: 'absolute',
              top: -60,
              right: -60,
              width: 200,
              height: 200,
              borderRadius: 100,
              backgroundColor: theme.accent,
              opacity: 0.08,
            }}
          />
          <View style={{ padding: 22, gap: 18 }}>
            <View style={{ gap: 4 }}>
              <AppText
                variant="eyebrow"
                style={{ color: theme.accent, letterSpacing: 1.4 }}>
                Tonight · 7:30 PM
              </AppText>
              <AppText
                variant="display"
                style={
                  Platform.OS === 'web'
                    ? ({
                        backgroundImage: `linear-gradient(90deg, #FFFFFF 0%, ${theme.accentStrong} 120%)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontSize: 38,
                        lineHeight: 42,
                      } as any)
                    : { color: '#FFFFFF', fontSize: 38, lineHeight: 42 }
                }>
                Portside Padel
              </AppText>
              <AppText style={{ color: 'rgba(255,255,255,0.50)', fontSize: 14 }}>
                Court 3 · Dubai Marina
              </AppText>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ flexDirection: 'row' }}>
                {players.slice(0, 3).map((p, i) => (
                  <View key={p.id} style={{ marginLeft: i > 0 ? -10 : 0, zIndex: 3 - i }}>
                    <AvatarBadge initials={p.initials} size={38} heroMode showOnline={i < 2} />
                  </View>
                ))}
              </View>
              <AppText style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, flex: 1 }}>
                3 of 4 players confirmed
              </AppText>
              <Pill label="Need 1 more" tone="urgent" />
            </View>

            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              <Pill label="AED 55 / player" tone="sunken" />
              <Pill label="Split enabled" tone="sunken" />
            </View>

            <View style={{ flexDirection: 'row', gap: 10 }}>
              <ActionButton label="View booking" tone="inverse" />
              <ActionButton label="Invite player" tone="dark" />
            </View>
          </View>
        </View>
      </Reveal>

      {/* ── Urgent fill ── */}
      <Reveal delay={50}>
        <SurfaceCard tone="urgent">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                backgroundColor: theme.urgent,
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
              <AppText
                style={{ color: '#fff', fontSize: 20, fontWeight: '800', lineHeight: 24 }}>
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

      {/* ── Quick actions ── */}
      <Reveal delay={80}>
        <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
          {[
            { label: 'Book a court', sub: '4 open tonight' },
            { label: 'Join a match', sub: '8 games live' },
            { label: 'Find a coach', sub: 'Today 6:15 PM' },
            { label: 'Gear market', sub: '12 items near you' },
          ].map((a) => (
            <View
              key={a.label}
              style={{
                flexGrow: 1,
                minWidth: 155,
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
          <View
            style={{
              borderRadius: 12,
              overflow: 'hidden',
              borderWidth: 1,
              borderColor: theme.border,
            }}>
            {players.slice(0, 3).map((player, i) => (
              <MatchRow key={player.id} player={player} last={i === 2} />
            ))}
          </View>
          <ActionButton label="See all matches" tone="secondary" fullWidth />
        </SurfaceCard>
      </Reveal>

      {/* ── Courts (photo-style) + Tournaments ── */}
      <View style={{ flexDirection: twoCol ? 'row' : 'column', gap: 16 }}>
        <Reveal delay={140} style={{ flex: 1 }}>
          <SurfaceCard noPadding>
            <View style={{ padding: 20, paddingBottom: 4 }}>
              <SectionHeading eyebrow="Nearby courts" title="Best options now" />
            </View>
            <View style={{ gap: 0 }}>
              {featuredCourts.map((court, i) => (
                <CourtCard key={court.id} court={court} gradientIndex={i} last={i === featuredCourts.length - 1} />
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
      <Reveal delay={190}>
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
        paddingVertical: 13,
        backgroundColor: theme.surface,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: theme.border,
      }}>
      <AvatarBadge initials={player.initials} size={44} showOnline={isOnline} />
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
        <AppText variant="caption" style={{ color: theme.gold, fontWeight: '600' }}>
          ★ {player.rating.toFixed(1)}
        </AppText>
        <ActionButton label="Invite" tone="secondary" compact />
      </View>
    </View>
  );
}

function CourtCard({
  court,
  gradientIndex,
  last,
}: {
  court: (typeof featuredCourts)[number];
  gradientIndex: number;
  last: boolean;
}) {
  const theme = useSportmateTheme();

  return (
    <View
      style={{
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: theme.border,
        overflow: 'hidden',
      }}>
      {/* Photo-style banner */}
      <View
        style={[
          { height: 70, justifyContent: 'flex-end', padding: 12 },
          gradientStyle(gradientIndex),
        ]}>
        <View
          style={{
            position: 'absolute',
            top: -30,
            right: -20,
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: '#FFFFFF',
            opacity: 0.04,
          }}
        />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.online }} />
          <AppText style={{ color: 'rgba(255,255,255,0.75)', fontSize: 11, fontWeight: '600' }}>
            {court.openSlots}
          </AppText>
        </View>
      </View>

      {/* Details */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 14,
          paddingVertical: 11,
          gap: 10,
          backgroundColor: theme.surface,
        }}>
        <View style={{ flex: 1, gap: 1 }}>
          <AppText variant="bodyStrong">{court.name}</AppText>
          <AppText variant="caption" tone="muted">{court.area}</AppText>
        </View>
        <AppText variant="bodyStrong" tone="accent">{court.price}</AppText>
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
      <AvatarBadge initials={coach.initials} size={46} showOnline />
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
