import { Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { ActionButton } from '@/components/sportmate/action-button';
import { AppText } from '@/components/sportmate/app-text';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { Pill } from '@/components/sportmate/pill';
import { RadarMap } from '@/components/sportmate/radar-map';
import { Reveal } from '@/components/sportmate/reveal';
import { ScreenShell } from '@/components/sportmate/screen-shell';
import { SportBadge } from '@/components/sportmate/sport-badge';
import { CourtGradients, useSportmateTheme } from '@/constants/sportmate-theme';
import { featuredCourts, players, tournaments } from '@/data/mock-data';
import { useState } from 'react';

const gradientStyle = (i: number): object =>
  Platform.select({
    web: { backgroundImage: CourtGradients[i % CourtGradients.length]!.web },
    default: { backgroundColor: CourtGradients[i % CourtGradients.length]!.solid },
  }) as object;

const SPORT_FILTERS = ['All', 'Padel', 'Tennis', 'Pickle'] as const;

const VENUE_FEATURES = [
  { icon: '📋', title: 'Availability boards', detail: 'Live open courts & flash deals' },
  { icon: '🏆', title: 'Tournament posts', detail: 'In-app payment & waitlists' },
  { icon: '📍', title: 'Arrival tracking', detail: 'See players on-site in real time' },
  { icon: '💳', title: 'Split payments', detail: 'Auto-split between confirmed players' },
] as const;

export function CourtsScreen() {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const edgePad = width >= 1024 ? 32 : width >= 768 ? 24 : 16;
  const twoCol = width >= 900;
  const [sportFilter, setSportFilter] = useState<typeof SPORT_FILTERS[number]>('All');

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

      {/* ── Live status bar ── */}
      <Reveal delay={20}>
        <View
          style={{
            flexDirection: 'row',
            gap: 10,
            padding: 16,
            borderRadius: 18,
            borderCurve: 'continuous',
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.border,
            boxShadow: theme.shadow,
          }}>
          {[
            { value: '18', label: 'Courts active', color: theme.online },
            { value: '4', label: 'Open tonight', color: theme.accent },
            { value: '3', label: 'Tourneys soon', color: theme.gold },
          ].map((stat, i) => (
            <View
              key={stat.label}
              style={{
                flex: 1,
                alignItems: 'center',
                gap: 4,
                paddingVertical: 4,
                borderRightWidth: i < 2 ? 1 : 0,
                borderRightColor: theme.border,
              }}>
              <AppText style={{ fontSize: 26, fontWeight: '800', color: stat.color, lineHeight: 30 }}>
                {stat.value}
              </AppText>
              <AppText variant="caption" tone="muted" style={{ textAlign: 'center', fontSize: 11 }}>
                {stat.label}
              </AppText>
            </View>
          ))}
        </View>
      </Reveal>

      {/* ── Sport type filter ── */}
      <Reveal delay={40}>
        <View style={{ marginHorizontal: -edgePad }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: edgePad, gap: 8 }}>
            {SPORT_FILTERS.map((f) => (
              <Pressable
                key={f}
                onPress={() => setSportFilter(f)}
                style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
                <View
                  style={{
                    paddingHorizontal: 20,
                    paddingVertical: 10,
                    borderRadius: 999,
                    backgroundColor: sportFilter === f ? theme.accent : theme.surface,
                    borderWidth: 1.5,
                    borderColor: sportFilter === f ? theme.accent : theme.border,
                    boxShadow: sportFilter === f ? undefined : theme.shadow,
                  }}>
                  <AppText
                    variant="label"
                    style={{ color: sportFilter === f ? '#FFFFFF' : theme.muted, fontWeight: '600' }}>
                    {f}
                  </AppText>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Reveal>

      {/* ── Featured courts horizontal carousel ── */}
      <Reveal delay={70}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText variant="title">Featured Courts</AppText>
            <Pressable>
              <AppText variant="caption" tone="accent">View all →</AppText>
            </Pressable>
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 14 }}>
              {featuredCourts.map((court, i) => (
                <Pressable key={court.id} style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}>
                  <View
                    style={{
                      width: 220,
                      borderRadius: 22,
                      borderCurve: 'continuous',
                      overflow: 'hidden',
                      borderWidth: i === 0 ? 2 : 1,
                      borderColor: i === 0 ? theme.accent : theme.border,
                      backgroundColor: theme.surface,
                      boxShadow: i === 0 ? `0 6px 24px ${theme.accentSurface}` : theme.shadow,
                    }}>
                    {/* Photo gradient banner */}
                    <View
                      style={[
                        { height: 140, justifyContent: 'space-between', padding: 14, flexDirection: 'row', alignItems: 'flex-start' },
                        gradientStyle(i),
                      ]}>
                      <View style={{ gap: 6 }}>
                        {i === 0 && <Pill label="Hot now" tone="urgent" />}
                      </View>
                      <View style={{ alignItems: 'flex-end', gap: 6 }}>
                        <AppText style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 16 }}>{court.price}</AppText>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                          <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.online }} />
                          <AppText style={{ color: 'rgba(255,255,255,0.70)', fontSize: 11, fontWeight: '600' }}>
                            {court.openSlots}
                          </AppText>
                        </View>
                      </View>
                    </View>
                    {/* Details */}
                    <View style={{ padding: 16, gap: 8 }}>
                      <View style={{ gap: 3 }}>
                        <AppText variant="bodyStrong" style={{ fontSize: 15 }}>{court.name}</AppText>
                        <AppText variant="caption" tone="muted">{court.area}</AppText>
                      </View>
                      <AppText variant="caption" tone="muted" style={{ lineHeight: 18 }}>
                        {court.vibe}
                      </AppText>
                      <ActionButton label="Book now" tone={i === 0 ? 'primary' : 'secondary'} compact />
                    </View>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Live court map ── */}
      <Reveal delay={100}>
        <View style={{ gap: 14 }}>
          <AppText variant="title">Live Court Map</AppText>
          <RadarMap
            title="District view to exact club pins"
            subtitle="See when your crew has arrived at the court."
            markers={courtMarkers}
          />
        </View>
      </Reveal>

      {/* ── Tournaments ── */}
      <Reveal delay={130}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText variant="title">Tournaments</AppText>
            <Pill label="Register in-app" tone="gold" />
          </View>
          <View style={{ marginHorizontal: -edgePad }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: edgePad, gap: 12 }}>
              {tournaments.map((event, i) => (
                <Pressable key={event.id} style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}>
                  <View
                    style={[
                      {
                        width: 260,
                        borderRadius: 22,
                        borderCurve: 'continuous',
                        overflow: 'hidden',
                        boxShadow: theme.shadowStrong,
                      },
                      gradientStyle(i + 1),
                    ]}>
                    <View style={{ padding: 22, gap: 14 }}>
                      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                        <SportBadge sport={event.sport as 'Padel' | 'Tennis'} small />
                        <Pill label={event.fee} tone="gold" />
                        <Pill label={event.date} tone="sunken" />
                      </View>
                      <View style={{ gap: 6 }}>
                        <AppText style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 18, lineHeight: 22 }}>
                          {event.title}
                        </AppText>
                        <AppText style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12 }}>
                          {event.host}
                        </AppText>
                        <AppText style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, lineHeight: 18 }}>
                          {event.note}
                        </AppText>
                      </View>
                      <ActionButton label="Register & pay →" tone="inverse" />
                    </View>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Reveal>

      {/* ── Arrival tracker ── */}
      <Reveal delay={160}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText variant="title">Players En Route</AppText>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: theme.online }} />
              <AppText variant="caption" tone="muted">Live</AppText>
            </View>
          </View>
          <View
            style={{
              borderRadius: 18,
              borderCurve: 'continuous',
              overflow: 'hidden',
              borderWidth: 1,
              borderColor: theme.border,
              backgroundColor: theme.surface,
            }}>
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
                    gap: 14,
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    borderBottomWidth: i < 2 ? 1 : 0,
                    borderBottomColor: theme.border,
                  }}>
                  <AvatarBadge initials={p.initials} size={44} showOnline={onsite} />
                  <View style={{ flex: 1 }}>
                    <AppText variant="bodyStrong">{p.name}</AppText>
                    <AppText variant="caption" style={{ color: onsite ? theme.online : theme.muted }}>
                      {p.arrivalStatus}
                    </AppText>
                  </View>
                  <AppText variant="caption" tone="muted">{p.usualCourt.split(',')[0]}</AppText>
                </View>
              );
            })}
          </View>
        </View>
      </Reveal>

      {/* ── Venue portal (for clubs) ── */}
      <Reveal delay={190}>
        <View
          style={{
            borderRadius: 22,
            borderCurve: 'continuous',
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: theme.border,
            backgroundColor: theme.surface,
            padding: 20,
            gap: 16,
            boxShadow: theme.shadow,
          }}>
          <View style={{ gap: 4 }}>
            <AppText variant="eyebrow" tone="accent" style={{ letterSpacing: 1.2 }}>For Venues</AppText>
            <AppText variant="title" style={{ fontSize: 20 }}>What clubs can manage</AppText>
          </View>
          <View style={{ flexDirection: twoCol ? 'row' : 'column', gap: 10, flexWrap: 'wrap' }}>
            {VENUE_FEATURES.map((f) => (
              <View
                key={f.title}
                style={{
                  flex: 1,
                  minWidth: 160,
                  flexDirection: 'row',
                  gap: 12,
                  padding: 14,
                  borderRadius: 14,
                  backgroundColor: theme.surfaceSunken,
                  borderWidth: 1,
                  borderColor: theme.border,
                  alignItems: 'flex-start',
                }}>
                <AppText style={{ fontSize: 22, lineHeight: 26 }}>{f.icon}</AppText>
                <View style={{ flex: 1, gap: 2 }}>
                  <AppText variant="bodyStrong" style={{ fontSize: 13 }}>{f.title}</AppText>
                  <AppText variant="caption" tone="muted">{f.detail}</AppText>
                </View>
              </View>
            ))}
          </View>
          <ActionButton label="Register your club →" tone="primary" fullWidth />
        </View>
      </Reveal>

    </ScreenShell>
  );
}
