import { type ReactNode, useEffect } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { AuthScreen } from '@/components/sportmate/auth-screen';
import { AppText } from '@/components/sportmate/app-text';
import { useSportmateTheme } from '@/constants/sportmate-theme';
import { useAuthStore } from '@/store/auth-store';
import { useSportmateStore } from '@/store/sportmate-store';

export function AppBootstrap({ children }: { children: ReactNode }) {
  const theme = useSportmateTheme();
  const authError = useAuthStore((state) => state.error);
  const authInitialized = useAuthStore((state) => state.initialized);
  const authIsBusy = useAuthStore((state) => state.isBusy);
  const initializeAuth = useAuthStore((state) => state.initialize);
  const session = useAuthStore((state) => state.session);
  const error = useSportmateStore((state) => state.error);
  const fetchAppData = useSportmateStore((state) => state.fetchAppData);
  const hasLoaded = useSportmateStore((state) => state.hasLoaded);
  const status = useSportmateStore((state) => state.status);

  useEffect(() => {
    if (!authInitialized) {
      initializeAuth().catch(() => {});
    }
  }, [authInitialized, initializeAuth]);

  useEffect(() => {
    if (authInitialized && session && !hasLoaded && status === 'idle') {
      fetchAppData().catch(() => {});
    }
  }, [authInitialized, fetchAppData, hasLoaded, session, status]);

  if (!authInitialized && authIsBusy) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: theme.canvas,
          paddingHorizontal: 24,
          gap: 16,
        }}>
        <ActivityIndicator color={theme.accent} size="large" />
        <View style={{ alignItems: 'center', gap: 6 }}>
          <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink }}>
            Restoring your session
          </AppText>
          <AppText style={{ fontSize: 14, color: theme.muted, textAlign: 'center' }}>
            Checking Supabase authentication before loading the live SportMate experience.
          </AppText>
        </View>
      </View>
    );
  }

  if (!session) {
    return <AuthScreen />;
  }

  if (status === 'loading' && !hasLoaded) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: theme.canvas,
          paddingHorizontal: 24,
          gap: 16,
        }}>
        <ActivityIndicator color={theme.accent} size="large" />
        <View style={{ alignItems: 'center', gap: 6 }}>
          <AppText style={{ fontSize: 20, fontWeight: '800', color: theme.ink }}>
            Loading SportMate
          </AppText>
          <AppText style={{ fontSize: 14, color: theme.muted, textAlign: 'center' }}>
            Connecting the app to your local backend and loading live Postgres data.
          </AppText>
        </View>
      </View>
    );
  }

  if (status === 'error' && !hasLoaded) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: theme.canvas,
          paddingHorizontal: 24,
          gap: 20,
        }}>
        <View
          style={{
            width: '100%',
            maxWidth: 420,
            borderRadius: 24,
            padding: 24,
            gap: 16,
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.border,
          }}>
          <View style={{ gap: 6 }}>
            <AppText style={{ fontSize: 22, fontWeight: '900', color: theme.ink }}>
              Backend connection failed
            </AppText>
            <AppText style={{ fontSize: 14, lineHeight: 20, color: theme.muted }}>
              {error ?? authError ?? 'SportMate could not reach the local API. Start the backend and try again.'}
            </AppText>
          </View>
          <Pressable onPress={() => fetchAppData(true).catch(() => {})} style={({ pressed }) => ({ opacity: pressed ? 0.82 : 1 })}>
            <View
              style={{
                height: 46,
                borderRadius: 14,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: theme.accent,
              }}>
              <AppText style={{ color: theme.accentOnDark, fontSize: 13, fontWeight: '900', letterSpacing: 0.4 }}>
                RETRY CONNECTION
              </AppText>
            </View>
          </Pressable>
        </View>
      </View>
    );
  }

  return <>{children}</>;
}
