import { StatusBar } from 'expo-status-bar';

import AppTabs from '@/components/app-tabs';
import { AppBootstrap } from '@/components/sportmate/app-bootstrap';
import { ThemeProvider, useThemeMode } from '@/context/theme-context';

function Layout() {
  const { mode } = useThemeMode();
  return (
    <>
      <StatusBar style={mode === 'night' ? 'light' : 'dark'} />
      <AppBootstrap>
        <AppTabs />
      </AppBootstrap>
    </>
  );
}

export default function TabLayout() {
  return (
    <ThemeProvider>
      <Layout />
    </ThemeProvider>
  );
}
