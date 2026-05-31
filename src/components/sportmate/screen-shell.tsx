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
          gap: SportmateSpacing.lg,
          alignItems: 'center',
        }}>
        <View style={{ width: '100%', maxWidth: SportmateMaxWidth, gap: SportmateSpacing.lg }}>
          {/* App header */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingVertical: 4,
            }}>
            <View style={{ gap: 1 }}>
              <AppText
                variant="eyebrow"
                tone="accent"
                style={{ letterSpacing: 1.5 }}>
                SportMate
              </AppText>
              <AppText variant="title" tone="ink">
                Dubai Marina
              </AppText>
            </View>

            <AvatarBadge
              initials={currentUser.initials}
              size={40}
              showOnline
            />
          </View>

          {children}
        </View>
      </ScrollView>
    </View>
  );
}
