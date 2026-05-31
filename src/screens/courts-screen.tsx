import { Platform, View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AppText } from '@/components/sportmate/app-text';
import { Pill } from '@/components/sportmate/pill';
import { RadarMap } from '@/components/sportmate/radar-map';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SectionHeading } from '@/components/sportmate/section-heading';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { SurfaceCard } from '@/components/sportmate/surface-card';
import { CourtGradients, useSportmateTheme } from '@/constants/sportmate-theme';
import { featuredCourts, players, tournaments } from '@/data/mock-data';

export function CourtsScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const twoCol = width >= 900;

  const courtMarkers = featuredCourts.map((c, i) => ({
    id: c.id,
    x: c.markerX,
    y: c.markerY,
    label: c.name,
    meta: i === 0 ? 'Players arriving now' : c.openSlots,
    state: i === 0 ? ('arrived' as const) : i === 1 ? ('moving' as const) : ('new' as const),
  }));

  return (
    <ScreenShell>
      {/* Hero */}
      <Reveal delay={20}>
        <SurfaceCard tone="hero">
          <SectionHeading
            eyebrow="Dubai · 18 courts active"
            title="Book courts & clubs"
            subtitle="Live availability, arrival tracking, in-app tournament registration."
            inverse
            aside={<Pill label="18 nearby" tone="inverse" />}
          />
        </SurfaceCard>
      </Reveal>

      {/* Map + venue portal */}
      <View style={{ flexDirection: twoCol ? 'row' : 'column', gap: 16 }}>
        <Reveal delay={60} style={{ flex: 1.4 }}>
          <RadarMap
            title="Live court map"
            subtitle="District view to exact club pins — see when your crew has arrived."
            markers={courtMarkers}
          />
        </Reveal>

        <Reveal delay={90} style={{ flex: 1 }}>
          <SurfaceCard style={{ flex: 1, gap: 14 }}>
            <SectionHeading eyebrow="Venue portal" title="What clubs can manage" />
            <View style={{ gap: 8 }}>
              {[
                { title: 'Availability boards', detail: 'Publish open courts and flash discounts live.' },
                { title: 'Tournament posts', detail: 'Collect payment in-app, handle waitlists.' },
                { title: 'Arrival verification', detail: 'See when players are on-site.' },
                { title: 'Split payments', detail: 'Auto cost splits between confirmed players.' },
              ].map((f) => (
                <View
                  key={f.title}
                  style={{
                    flexDirection: 'row',
                    gap: 12,
                    padding: 12,
                    borderRadius: 10,
                    borderWidth: 1,
                    borderColor: theme.border,
                    backgroundColor: theme.surfaceSunken,
                  }}>
                  <View
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: theme.accent,
                      marginTop: 5,
                    }}
                  />
                  <View style={{ flex: 1, gap: 2 }}>
                    <AppText variant="bodyStrong">{f.title}</AppText>
                    <AppText variant="caption" tone="muted">{f.detail}</AppText>
                  </View>
                </View>
              ))}
            </View>
            <ActionButton label="Register your club" tone="primary" fullWidth />
          </SurfaceCard>
        </Reveal>
      </View>

      {/* Featured courts */}
      <Reveal delay={120}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Featured courts"
            title="Where players usually play"
            aside={<Pill label="18 nearby" tone="solid" />}
          />
          <View style={{ gap: 10 }}>
            {featuredCourts.map((court, i) => (
              <CourtCard key={court.id} court={court} featured={i === 0} index={i} />
            ))}
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Tournaments */}
      <Reveal delay={150}>
        <SurfaceCard>
          <SectionHeading
            eyebrow="Tournaments"
            title="Register and pay in-app"
          />
          <View style={{ gap: 10 }}>
            {tournaments.map((event) => (
              <View
                key={event.id}
                style={{
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: theme.border,
                  backgroundColor: theme.surfaceRaised,
                  padding: 16,
                  gap: 10,
                }}>
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                  <SportBadge sport={event.sport as 'Padel' | 'Tennis'} small />
                  <Pill label={event.fee} tone="gold" />
                  <Pill label={event.date} tone="default" />
                </View>
                <AppText variant="title">{event.title}</AppText>
                <AppText variant="caption" tone="muted">{event.host}</AppText>
                <AppText variant="caption" tone="muted">{event.note}</AppText>
                <ActionButton label="Register & pay" tone="primary" compact />
              </View>
            ))}
          </View>
        </SurfaceCard>
      </Reveal>

      {/* Arrival tracker */}
      <Reveal delay={180}>
        <SurfaceCard>
          <SectionHeading eyebrow="Arrival tracker" title="Players en route tonight" />
          <View style={{ gap: 1, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: theme.border }}>
            {players.slice(0, 3).map((p, i) => {
              const onsite =
                p.arrivalStatus.includes('Reached') ||
                p.arrivalStatus.includes('now') ||
                p.arrivalStatus.includes('Warm-up');
              return (
                <View
                  key={p.id}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                    backgroundColor: theme.surface,
                    borderBottomWidth: i < 2 ? 1 : 0,
                    borderBottomColor: theme.border,
                  }}>
                  <View
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: onsite ? theme.online : theme.warm,
                    }}
                  />
                  <View style={{ flex: 1 }}>
                    <AppText variant="bodyStrong">{p.name}</AppText>
                    <AppText variant="caption" tone="muted">{p.arrivalStatus}</AppText>
                  </View>
                  <AppText variant="caption" tone="muted">{p.usualCourt.split(',')[0]}</AppText>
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
  featured,
  index,
}: {
  court: (typeof featuredCourts)[number];
  featured: boolean;
  index: number;
}) {
  const theme = useSportmateTheme();
  const grad = CourtGradients[index % CourtGradients.length]!;
  const bannerStyle = Platform.select({
    web: { backgroundImage: grad.web },
    default: { backgroundColor: grad.solid },
  }) as object;

  return (
    <View
      style={{
        borderRadius: 14,
        borderWidth: 1,
        borderColor: featured ? theme.accent : theme.border,
        overflow: 'hidden',
        boxShadow: featured ? `0 4px 20px ${theme.accentSurface}` : theme.shadow,
      }}>
      {/* Photo banner */}
      <View style={[{ height: 80, justifyContent: 'space-between', padding: 12, flexDirection: 'row', alignItems: 'flex-start' }, bannerStyle]}>
        {featured && <Pill label="Hot now" tone="solid" />}
        <View style={{ marginLeft: 'auto' as any }}>
          <AppText variant="bodyStrong" style={{ color: '#FFFFFF' }}>{court.price}</AppText>
        </View>
      </View>
      {/* Details */}
      <View style={{ padding: 14, gap: 8, backgroundColor: theme.surface }}>
        <View style={{ gap: 2 }}>
          <AppText variant="title">{court.name}</AppText>
          <AppText variant="caption" tone="muted">{court.area}</AppText>
        </View>
        <AppText variant="caption" tone="muted">{court.vibe}</AppText>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: theme.online }} />
            <AppText variant="caption" tone="muted">{court.openSlots}</AppText>
          </View>
          <ActionButton label="Book now" tone={featured ? 'primary' : 'secondary'} compact />
        </View>
      </View>
    </View>
  );
}
