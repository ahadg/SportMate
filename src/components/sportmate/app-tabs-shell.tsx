import { Platform } from 'react-native';
import {
  Tabs,
  TabList,
  TabSlot,
  TabTrigger,
  type TabListProps,
  type TabTriggerSlotProps,
} from 'expo-router/ui';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { FloatingTabBarHeight, useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

const tabs = [
  { name: 'home', href: '/', label: 'Home', symbol: 'house.fill' },
  { name: 'radar', href: '/explore', label: 'Players', symbol: 'person.2.fill' },
  { name: 'courts', href: '/courts', label: 'Courts', symbol: 'sportscourt.fill' },
  { name: 'circle', href: '/community', label: 'Groups', symbol: 'bubble.left.and.bubble.right.fill' },
  { name: 'profile', href: '/profile', label: 'Me', symbol: 'person.circle.fill' },
] as const;

export function AppTabsShell() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <FloatingTabList>
          {tabs.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} href={tab.href} asChild>
              <TabButton symbol={tab.symbol}>{tab.label}</TabButton>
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
  const maxWidth = width > 820 ? 520 : width - 32;

  return (
    <View
      {...props}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 20,
        alignItems: 'center',
        paddingHorizontal: 16,
        pointerEvents: 'box-none',
      }}>
      <View
        style={{
          height: FloatingTabBarHeight,
          width: '100%',
          maxWidth,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 4,
          borderRadius: 22,
          borderCurve: 'continuous',
          paddingHorizontal: 8,
          backgroundColor: theme.tabBar,
          borderWidth: 1,
          borderColor: theme.border,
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
  symbol,
  ...props
}: TabTriggerSlotProps & { symbol: string }) {
  const theme = useSportmateTheme();

  return (
    <Pressable
      {...props}
      style={({ pressed }) => ({
        flex: 1,
        opacity: pressed ? 0.75 : 1,
      })}>
      <View
        style={{
          flex: 1,
          borderRadius: 14,
          borderCurve: 'continuous',
          paddingVertical: 9,
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          backgroundColor: isFocused ? theme.accentSurface : 'transparent',
        }}>
        {Platform.OS === 'ios' || Platform.OS === 'macos' ? (
          <SymbolView
            name={symbol as any}
            style={{ width: 22, height: 22 }}
            tintColor={isFocused ? theme.accent : theme.faint}
            type="monochrome"
          />
        ) : (
          <View
            style={{
              width: 22,
              height: 4,
              borderRadius: 2,
              backgroundColor: isFocused ? theme.accent : 'transparent',
            }}
          />
        )}
        <AppText
          variant="label"
          style={{
            color: isFocused ? theme.accent : theme.faint,
            fontSize: 10,
            letterSpacing: 0.4,
          }}>
          {children}
        </AppText>
      </View>
    </Pressable>
  );
}
