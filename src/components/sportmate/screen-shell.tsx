import { type ReactNode } from 'react';
import { Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import {
  FloatingTabBarHeight,
  SportmateMaxWidth,
  SportmateSpacing,
  useSportmateTheme,
} from '@/constants/sportmate-theme';
import { useThemeMode } from '@/context/theme-context';
import { AppText } from '@/components/sportmate/app-text';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { useSportmateStore } from '@/store/sportmate-store';

const isWeb = Platform.OS === 'web';

function getGreetingParts(): { eyebrow: string; emoji: string } {
  const h = new Date().getHours();
  if (h < 5)  return { eyebrow: 'Up late',       emoji: '🌙' };
  if (h < 12) return { eyebrow: 'Good morning',  emoji: '☀️' };
  if (h < 17) return { eyebrow: 'Good afternoon',emoji: '⛅' };
  if (h < 21) return { eyebrow: 'Good evening',  emoji: '🌆' };
  return       { eyebrow: 'Night session',       emoji: '🌙' };
}

export function ScreenShell({ children }: { children: ReactNode }) {
  const theme = useSportmateTheme();
  const { mode, toggle } = useThemeMode();
  const currentUser = useSportmateStore((state) => state.currentUser);
  const featuredCourts = useSportmateStore((state) => state.featuredCourts);
  const { width } = useWindowDimensions();
  const px = width >= 1024 ? 32 : width >= 768 ? 24 : 16;
  const { eyebrow, emoji } = getGreetingParts();
  const firstName = currentUser.name.split(' ')[0] ?? 'Player';
  const locationLabel = currentUser.homeZone;
  const openCourtCount = featuredCourts.filter((court) => court.openSlotsCount > 0).length;
  const liveCourtLabel =
    openCourtCount > 0 ? `${openCourtCount} courts live` : 'Discovering courts';

  return (
    <View style={{ flex: 1, backgroundColor: theme.canvas }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          paddingHorizontal: px,
          paddingTop: 16,
          paddingBottom: FloatingTabBarHeight + 32,
          gap: SportmateSpacing.xl,
          alignItems: 'center',
        }}>
        <View style={{ width: '100%', maxWidth: SportmateMaxWidth, gap: SportmateSpacing.xl }}>

          {/* ── Header ── */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            paddingTop: 4,
          }}>

            {/* Left: eyebrow + name + location */}
            <View style={{ flex: 1, gap: 2 }}>
              {/* Eyebrow */}
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <AppText style={{
                  fontSize: 11, fontWeight: '700', color: theme.muted,
                  letterSpacing: 1.4, textTransform: 'uppercase',
                }}>
                  {eyebrow}
                </AppText>
                <AppText style={{ fontSize: 14 }}>{emoji}</AppText>
              </View>

              {/* Name — large & bold */}
              <AppText style={{
                fontSize: 30, fontWeight: '900', color: theme.ink,
                letterSpacing: -0.9, lineHeight: 34,
              }}>
                {firstName}
              </AppText>

              {/* Location pill */}
              <View style={{
                flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2,
              }}>
                <View style={{
                  width: 7, height: 7, borderRadius: 3.5,
                  backgroundColor: theme.online,
                  ...(isWeb ? { boxShadow: `0 0 6px ${theme.online}80` } : {}),
                }} />
                <AppText style={{ fontSize: 12, color: theme.muted, fontWeight: '600' }}>
                  {locationLabel} · {liveCourtLabel}
                </AppText>
              </View>
            </View>

            {/* Right: icon buttons */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 2 }}>

              {/* Theme toggle */}
              <Pressable onPress={toggle} style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}>
                <View style={{
                  width: 38, height: 38, borderRadius: 12,
                  backgroundColor: theme.surface,
                  borderWidth: 1, borderColor: theme.border,
                  alignItems: 'center', justifyContent: 'center',
                  ...(isWeb ? { boxShadow: theme.shadow } : {}),
                }}>
                  <AppText style={{ fontSize: 16 }}>{mode === 'night' ? '☀️' : '🌙'}</AppText>
                </View>
              </Pressable>

              {/* Notification bell */}
              <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1 })}>
                <View style={{
                  width: 38, height: 38, borderRadius: 12,
                  backgroundColor: theme.surface,
                  borderWidth: 1, borderColor: theme.border,
                  alignItems: 'center', justifyContent: 'center',
                  ...(isWeb ? { boxShadow: theme.shadow } : {}),
                }}>
                  <AppText style={{ fontSize: 16 }}>🔔</AppText>
                  <View style={{
                    position: 'absolute', top: 7, right: 7,
                    width: 8, height: 8, borderRadius: 4,
                    backgroundColor: theme.urgent,
                    borderWidth: 1.5, borderColor: theme.canvas,
                  }} />
                </View>
              </Pressable>

              {/* Avatar */}
              <AvatarBadge initials={currentUser.initials} size={38} showOnline />
            </View>
          </View>

          {children}
        </View>
      </ScrollView>
    </View>
  );
}
