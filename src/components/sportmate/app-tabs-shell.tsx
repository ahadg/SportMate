import { Platform } from 'react-native';
import {
  Tabs,
  TabList,
  TabSlot,
  TabTrigger,
  type TabListProps,
  type TabTriggerSlotProps,
} from 'expo-router/ui';
import { Pressable, Text, View, useWindowDimensions } from 'react-native';

import { FloatingTabBarHeight, useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

const tabs = [
  { name: 'home', href: '/', label: 'Home', symbol: 'house.fill', emoji: '⌂' },
  { name: 'radar', href: '/explore', label: 'Players', symbol: 'person.2.fill', emoji: '◉' },
  { name: 'courts', href: '/courts', label: 'Courts', symbol: 'sportscourt.fill', emoji: '⊞' },
  {
    name: 'circle',
    href: '/community',
    label: 'Groups',
    symbol: 'bubble.left.and.bubble.right.fill',
    emoji: '⌤',
  },
  { name: 'profile', href: '/profile', label: 'Me', symbol: 'person.circle.fill', emoji: '◌' },
] as const;

export function AppTabsShell() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <FloatingTabList>
          {tabs.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} href={tab.href} asChild>
              <TabButton emoji={tab.emoji}>{tab.label}</TabButton>
            </TabTrigger>
          ))}
        </FloatingTabList>
      </TabList>
    </Tabs>
  );
}

function FloatingTabList(props: TabListProps) {
  const theme = useSportmateTheme();
  const { width } = useWindowDimensions();
  const maxWidth = width > 820 ? 540 : width - 24;

  return (
    <View
      {...props}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 20,
        alignItems: 'center',
        paddingHorizontal: 12,
        pointerEvents: 'box-none',
      }}>
      <View
        style={{
          height: FloatingTabBarHeight,
          width: '100%',
          maxWidth,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 4,
          borderRadius: 24,
          borderCurve: 'continuous',
          paddingHorizontal: 8,
          paddingVertical: 8,
          backgroundColor: theme.tabBar,
          borderWidth: 1,
          borderColor: theme.stroke,
          boxShadow: theme.shadowStrong,
        }}>
        {props.children}
      </View>
    </View>
  );
}

function TabButton({
  children,
  isFocused,
  emoji,
  ...props
}: TabTriggerSlotProps & { emoji: string }) {
  const theme = useSportmateTheme();

  return (
    <Pressable
      {...props}
      style={({ pressed }) => ({
        flex: 1,
        opacity: pressed ? 0.82 : 1,
      })}>
      <View
        style={{
          flex: 1,
          borderRadius: 16,
          borderCurve: 'continuous',
          paddingHorizontal: 6,
          paddingVertical: 8,
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          backgroundColor: isFocused ? theme.accentLight : 'transparent',
        }}>
        <View
          style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            backgroundColor: isFocused ? theme.accent : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={{
              fontSize: 14,
              color: isFocused ? '#FFFFFF' : theme.muted,
              fontWeight: '700',
            }}>
            {emoji}
          </Text>
        </View>
        <AppText
          variant="label"
          tone={isFocused ? 'accent' : 'muted'}
          style={{ fontSize: 9, letterSpacing: 0.4 }}>
          {children}
        </AppText>
      </View>
    </Pressable>
  );
}
