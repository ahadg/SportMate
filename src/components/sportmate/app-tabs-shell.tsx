import {
  Tabs,
  TabList,
  TabSlot,
  TabTrigger,
  type TabListProps,
  type TabTriggerSlotProps,
} from 'expo-router/ui';
import { Pressable, View, useWindowDimensions } from 'react-native';

import {
  HomeIcon,
  PlayersIcon,
  CourtsIcon,
  GroupsIcon,
  ProfileIcon,
} from '@/components/sportmate/tab-icons';
import { FloatingTabBarHeight, useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

const tabs = [
  { name: 'home', href: '/', label: 'Home', Icon: HomeIcon },
  { name: 'radar', href: '/explore', label: 'Players', Icon: PlayersIcon },
  { name: 'courts', href: '/courts', label: 'Courts', Icon: CourtsIcon },
  { name: 'circle', href: '/community', label: 'Groups', Icon: GroupsIcon },
  { name: 'profile', href: '/profile', label: 'Me', Icon: ProfileIcon },
] as const;

export function AppTabsShell() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <FloatingTabList>
          {tabs.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} href={tab.href} asChild>
              <TabButton Icon={tab.Icon}>{tab.label}</TabButton>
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
          gap: 2,
          borderRadius: 24,
          borderCurve: 'continuous',
          paddingHorizontal: 6,
          backgroundColor: theme.tabBar,
          borderWidth: 1,
          borderColor: theme.border,
          boxShadow: '0 8px 32px rgba(0,0,0,0.28), 0 2px 8px rgba(0,0,0,0.20)',
        }}>
        {props.children}
      </View>
    </View>
  );
}

function TabButton({
  children,
  isFocused,
  Icon,
  ...props
}: TabTriggerSlotProps & { Icon: React.ComponentType<{ color: string; size?: number }> }) {
  const theme = useSportmateTheme();
  const iconColor = isFocused ? theme.accentOnDark : theme.faint;

  return (
    <Pressable
      {...props}
      style={({ pressed }) => ({
        flex: 1,
        opacity: pressed ? 0.72 : 1,
      })}>
      <View
        style={{
          flex: 1,
          borderRadius: 18,
          borderCurve: 'continuous',
          paddingVertical: 10,
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          backgroundColor: isFocused ? theme.accent : 'transparent',
        }}>
        <Icon color={iconColor} size={22} />
        <AppText
          variant="label"
          style={{
            color: iconColor,
            fontSize: 10,
            fontWeight: isFocused ? '800' : '600',
            letterSpacing: 0.3,
          }}>
          {children}
        </AppText>
      </View>
    </Pressable>
  );
}
