import { type ReactNode } from 'react';
import { Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import {
  FloatingTabBarHeight,
  SportmateMaxWidth,
  SportmateSpacing,
  useSportmateTheme,
} from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { currentUser } from '@/data/mock-data';

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 5)  return 'Up late?';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  if (h < 21) return 'Good evening';
  return 'Night session?';
}

export function ScreenShell({ children }: { children: ReactNode }) {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const px = width >= 1024 ? 32 : width >= 768 ? 24 : 16;
  const greeting = getGreeting();

  return (
    <View style={{ flex: 1, backgroundColor: theme.canvas }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          paddingHorizontal: px,
          paddingTop: 12,
          paddingBottom: FloatingTabBarHeight + 32,
          gap: SportmateSpacing.xl,
          alignItems: 'center',
        }}>
        <View style={{ width: '100%', maxWidth: SportmateMaxWidth, gap: SportmateSpacing.xl }}>

          {/* ── Header ── */}
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            justifyContent: 'space-between', paddingVertical: 6,
          }}>
            {/* Personalised greeting */}
            <View style={{ gap: 2 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <AppText style={{
                  fontSize: 20, fontWeight: '900', color: theme.ink,
                  letterSpacing: -0.5, lineHeight: 24,
                }}>
                  {greeting}, {currentUser.name.split(' ')[0]}
                </AppText>
                <AppText style={{ fontSize: 18 }}>
                  {greeting.startsWith('Good morning') ? '☀️'
                  : greeting.startsWith('Good afternoon') ? '⛅'
                  : greeting === 'Up late?' || greeting === 'Night session?' ? '🌙'
                  : '🌆'}
                </AppText>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: theme.online }} />
                <AppText style={{ fontSize: 12, color: theme.muted, fontWeight: '600' }}>
                  📍 Dubai Marina · 4 courts open
                </AppText>
              </View>
            </View>

            {/* Right: bell + avatar */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
                <View style={{
                  width: 40, height: 40, borderRadius: 13,
                  backgroundColor: theme.surfaceRaised,
                  borderWidth: 1, borderColor: theme.border,
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <AppText style={{ fontSize: 17 }}>🔔</AppText>
                  <View style={{
                    position: 'absolute', top: 5, right: 5,
                    width: 9, height: 9, borderRadius: 5,
                    backgroundColor: theme.urgent,
                    borderWidth: 1.5, borderColor: theme.canvas,
                  }} />
                </View>
              </Pressable>
              <AvatarBadge initials={currentUser.initials} size={40} showOnline />
            </View>
          </View>

          {children}
        </View>
      </ScrollView>
    </View>
  );
}
