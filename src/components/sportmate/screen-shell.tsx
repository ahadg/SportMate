import { type ReactNode } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import {
  FloatingTabBarHeight,
  SportmateMaxWidth,
  SportmateSpacing,
  useSportmateTheme,
} from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';
import { AvatarBadge } from '@/components/sportmate/avatar-badge';
import { currentUser } from '@/data/mock-data';

export function ScreenShell({ children }: { children: ReactNode }) {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();

  const px = width >= 1024 ? 32 : width >= 768 ? 24 : 16;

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

          {/* ── App header ── */}
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            justifyContent: 'space-between', paddingVertical: 6,
          }}>
            {/* Brand wordmark */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{
                width: 34, height: 34, borderRadius: 10,
                backgroundColor: theme.accent,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <AppText style={{ fontSize: 16, lineHeight: 20 }}>🎾</AppText>
              </View>
              <View style={{ gap: 0 }}>
                <AppText style={{
                  fontSize: 17, fontWeight: '900', color: theme.ink,
                  letterSpacing: -0.4, lineHeight: 20,
                }}>
                  SportMate
                </AppText>
                <AppText style={{ fontSize: 11, color: theme.muted, fontWeight: '600', letterSpacing: 0.3 }}>
                  📍 Dubai Marina
                </AppText>
              </View>
            </View>

            {/* Right side: notification + avatar */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
                <View style={{
                  width: 38, height: 38, borderRadius: 12,
                  backgroundColor: theme.surfaceRaised,
                  borderWidth: 1, borderColor: theme.border,
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <AppText style={{ fontSize: 16 }}>🔔</AppText>
                  {/* Red dot */}
                  <View style={{
                    position: 'absolute', top: 6, right: 6,
                    width: 8, height: 8, borderRadius: 4,
                    backgroundColor: theme.urgent,
                    borderWidth: 1.5, borderColor: theme.canvas,
                  }} />
                </View>
              </Pressable>
              <AvatarBadge initials={currentUser.initials} size={38} showOnline />
            </View>
          </View>

          {children}
        </View>
      </ScrollView>
    </View>
  );
}
