import { type ReactNode } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';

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
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function ScreenShell({ children }: { children: ReactNode }) {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();

  const horizontalPadding = width >= 1024 ? 32 : width >= 768 ? 24 : 16;

  return (
    <View style={{ flex: 1, backgroundColor: theme.canvas }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingTop: 12,
          paddingBottom: FloatingTabBarHeight + 40,
          gap: SportmateSpacing.lg,
          alignItems: 'center',
        }}>
        <View style={{ width: '100%', maxWidth: SportmateMaxWidth, gap: SportmateSpacing.lg }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingVertical: 6,
            }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <AvatarBadge
                initials={currentUser.initials}
                size={40}
                tone="accent"
                showOnline
              />
              <View style={{ gap: 1 }}>
                <AppText tone="muted" variant="caption">
                  {getGreeting()}
                </AppText>
                <AppText variant="bodyStrong">{currentUser.name.split(' ')[0]} 👋</AppText>
              </View>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View
                style={{
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  borderRadius: 10,
                  backgroundColor: theme.urgentLight,
                  borderWidth: 1,
                  borderColor: theme.urgent,
                }}>
                <AppText variant="label" tone="alert" style={{ letterSpacing: 0.3 }}>
                  🔴 1 URGENT
                </AppText>
              </View>
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  backgroundColor: theme.panel,
                  borderWidth: 1,
                  borderColor: theme.stroke,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <AppText style={{ fontSize: 16 }}>🔔</AppText>
              </View>
            </View>
          </View>

          {children}
        </View>
      </ScrollView>
    </View>
  );
}
