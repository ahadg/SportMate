import { useState, type ComponentProps } from 'react';
import { Platform, Pressable, ScrollView, TextInput, View, useWindowDimensions } from 'react-native';

import { AppText } from '@/components/sportmate/app-text';
import { HeroGradient, useSportmateTheme } from '@/constants/sportmate-theme';
import { useAuthStore } from '@/store/auth-store';

const heroStyle: object = Platform.select({
  web: { backgroundImage: HeroGradient.web },
  default: { backgroundColor: HeroGradient.solid },
}) as object;

type Mode = 'sign-in' | 'sign-up';

export function AuthScreen() {
  const theme = useSportmateTheme();
  const authError = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);
  const isBusy = useAuthStore((state) => state.isBusy);
  const isConfigured = useAuthStore((state) => state.isConfigured);
  const signInWithEmail = useAuthStore((state) => state.signInWithEmail);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const signUpWithEmail = useAuthStore((state) => state.signUpWithEmail);
  const { width } = useWindowDimensions();
  const [mode, setMode] = useState<Mode>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const cardWidth = width >= 1080 ? 540 : width >= 768 ? 480 : undefined;

  async function handleEmailSubmit() {
    clearError();
    setNotice(null);

    if (!email.trim() || !password.trim()) {
      setNotice('Enter both your email and password to continue.');
      return;
    }

    try {
      if (mode === 'sign-in') {
        await signInWithEmail(email, password);
        return;
      }

      const result = await signUpWithEmail(email, password);
      if (result.needsEmailConfirmation) {
        setNotice('Account created. Check your inbox to verify your email, then come back and sign in.');
      } else {
        setNotice('Account created and signed in.');
      }
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Authentication failed.');
    }
  }

  async function handleGoogleSubmit() {
    clearError();
    setNotice(null);

    try {
      await signInWithGoogle();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Google sign-in failed.');
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.canvas }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          paddingHorizontal: width >= 768 ? 28 : 16,
          paddingVertical: 28,
        }}>
        <View style={{ alignItems: 'center' }}>
          <View style={{ width: '100%', maxWidth: 1120, gap: 18 }}>
            <View
              style={[
                {
                  borderRadius: 28,
                  overflow: 'hidden',
                  padding: width >= 768 ? 28 : 22,
                  gap: 18,
                },
                heroStyle,
              ]}>
              <View
                style={{
                  position: 'absolute',
                  top: -50,
                  right: -50,
                  width: 180,
                  height: 180,
                  borderRadius: 90,
                  backgroundColor: '#FFFFFF',
                  opacity: 0.08,
                }}
              />
              <View
                style={{
                  position: 'absolute',
                  bottom: -70,
                  left: -10,
                  width: 180,
                  height: 180,
                  borderRadius: 90,
                  backgroundColor: theme.accent,
                  opacity: 0.12,
                }}
              />
              <View style={{ gap: 6 }}>
                <AppText variant="eyebrow" tone="online">
                  Supabase Auth
                </AppText>
                <AppText
                  style={{
                    color: '#FFFFFF',
                    fontSize: width >= 768 ? 40 : 32,
                    fontWeight: '900',
                    lineHeight: width >= 768 ? 44 : 36,
                    letterSpacing: -1,
                  }}>
                  Join matches faster with one account.
                </AppText>
                <AppText style={{ color: 'rgba(255,255,255,0.72)', maxWidth: 640, lineHeight: 22 }}>
                  Sign in with email and password, or continue with Google. Once you are in, SportMate unlocks the live app and keeps your session on device.
                </AppText>
              </View>

              <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
                {[
                  'Google sign-in',
                  'Persistent sessions',
                  'Expo + Supabase ready',
                ].map((pill) => (
                  <View
                    key={pill}
                    style={{
                      borderRadius: 999,
                      paddingHorizontal: 12,
                      paddingVertical: 7,
                      backgroundColor: 'rgba(255,255,255,0.10)',
                      borderWidth: 1,
                      borderColor: 'rgba(255,255,255,0.16)',
                    }}>
                    <AppText style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '700' }}>{pill}</AppText>
                  </View>
                ))}
              </View>
            </View>

            <View
              style={{
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: '100%',
                  maxWidth: cardWidth,
                  borderRadius: 28,
                  padding: width >= 768 ? 28 : 22,
                  gap: 18,
                  backgroundColor: theme.surface,
                  borderWidth: 1,
                  borderColor: theme.border,
                  boxShadow: theme.shadowStrong,
                }}>
                <View style={{ gap: 8 }}>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    <ModePill
                      active={mode === 'sign-in'}
                      label="Sign in"
                      onPress={() => {
                        setMode('sign-in');
                        setNotice(null);
                        clearError();
                      }}
                    />
                    <ModePill
                      active={mode === 'sign-up'}
                      label="Create account"
                      onPress={() => {
                        setMode('sign-up');
                        setNotice(null);
                        clearError();
                      }}
                    />
                  </View>
                  <View style={{ gap: 4 }}>
                    <AppText variant="headline">
                      {mode === 'sign-in' ? 'Welcome back' : 'Create your SportMate account'}
                    </AppText>
                    <AppText tone="muted" style={{ lineHeight: 21 }}>
                      {mode === 'sign-in'
                        ? 'Use the same credentials across mobile and web.'
                        : 'Email/password signup is powered by Supabase Auth and can be paired with Google sign-in.'}
                    </AppText>
                  </View>
                </View>

                <View style={{ gap: 12 }}>
                  <FieldLabel>Email</FieldLabel>
                  <AuthInput
                    autoCapitalize="none"
                    autoComplete="email"
                    keyboardType="email-address"
                    onChangeText={setEmail}
                    placeholder="you@example.com"
                    value={email}
                  />
                </View>

                <View style={{ gap: 12 }}>
                  <FieldLabel>Password</FieldLabel>
                  <AuthInput
                    autoCapitalize="none"
                    autoComplete="password"
                    onChangeText={setPassword}
                    placeholder={mode === 'sign-in' ? 'Enter your password' : 'Choose a strong password'}
                    secureTextEntry
                    value={password}
                  />
                </View>

                <Pressable
                  disabled={isBusy || !isConfigured}
                  onPress={() => {
                    handleEmailSubmit().catch(() => {});
                  }}
                  style={({ pressed }) => ({
                    opacity: isBusy || !isConfigured ? 0.6 : pressed ? 0.84 : 1,
                  })}>
                  <View
                    style={{
                      height: 50,
                      borderRadius: 16,
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: theme.accent,
                    }}>
                    <AppText style={{ color: theme.accentOnDark, fontSize: 13, fontWeight: '900', letterSpacing: 0.5 }}>
                      {isBusy ? 'WORKING…' : mode === 'sign-in' ? 'SIGN IN' : 'CREATE ACCOUNT'}
                    </AppText>
                  </View>
                </Pressable>

                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ flex: 1, height: 1, backgroundColor: theme.border }} />
                  <AppText tone="faint" variant="label">
                    or
                  </AppText>
                  <View style={{ flex: 1, height: 1, backgroundColor: theme.border }} />
                </View>

                <Pressable
                  disabled={isBusy || !isConfigured}
                  onPress={() => {
                    handleGoogleSubmit().catch(() => {});
                  }}
                  style={({ pressed }) => ({
                    opacity: isBusy || !isConfigured ? 0.6 : pressed ? 0.84 : 1,
                  })}>
                  <View
                    style={{
                      height: 50,
                      borderRadius: 16,
                      borderWidth: 1.5,
                      borderColor: theme.border,
                      backgroundColor: theme.surfaceRaised,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 10,
                    }}>
                    <AppText style={{ fontSize: 18, lineHeight: 20 }}>G</AppText>
                    <AppText style={{ color: theme.ink, fontSize: 13, fontWeight: '800', letterSpacing: 0.3 }}>
                      CONTINUE WITH GOOGLE
                    </AppText>
                  </View>
                </Pressable>

                {(notice || authError) && (
                  <View
                    style={{
                      borderRadius: 18,
                      padding: 16,
                      gap: 6,
                      backgroundColor: authError ? theme.urgentSurface : theme.accentSurface,
                      borderWidth: 1,
                      borderColor: authError ? theme.urgent + '35' : theme.accent + '35',
                    }}>
                    <AppText variant="label" tone={authError ? 'urgent' : 'accent'}>
                      {authError ? 'Authentication issue' : 'Heads up'}
                    </AppText>
                    <AppText tone={authError ? 'urgent' : 'muted'} style={{ lineHeight: 20 }}>
                      {authError ?? notice}
                    </AppText>
                  </View>
                )}

                <View
                  style={{
                    borderRadius: 18,
                    padding: 16,
                    gap: 8,
                    backgroundColor: theme.surfaceRaised,
                    borderWidth: 1,
                    borderColor: theme.border,
                  }}>
                  <AppText variant="label" tone="muted">
                    Setup checklist
                  </AppText>
                  <AppText tone="muted" style={{ lineHeight: 20 }}>
                    1. Put your Supabase URL and publishable key in `.env.local`.
                  </AppText>
                  <AppText tone="muted" style={{ lineHeight: 20 }}>
                    2. In Supabase Auth URL Configuration, allow your local web URL and native scheme redirects.
                  </AppText>
                  <AppText tone="muted" style={{ lineHeight: 20 }}>
                    3. Enable the Google provider in Supabase and connect your Google OAuth client there.
                  </AppText>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function ModePill({
  active,
  label,
  onPress,
}: {
  active: boolean;
  label: string;
  onPress: () => void;
}) {
  const theme = useSportmateTheme();

  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.84 : 1 })}>
      <View
        style={{
          borderRadius: 999,
          paddingHorizontal: 16,
          paddingVertical: 10,
          backgroundColor: active ? theme.accent : theme.surfaceRaised,
          borderWidth: 1,
          borderColor: active ? theme.accent : theme.border,
        }}>
        <AppText
          style={{
            color: active ? theme.accentOnDark : theme.muted,
            fontSize: 12,
            fontWeight: '800',
            letterSpacing: 0.3,
          }}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}

function FieldLabel({ children }: { children: string }) {
  return (
    <AppText variant="label" tone="muted">
      {children}
    </AppText>
  );
}

function AuthInput(props: ComponentProps<typeof TextInput>) {
  const theme = useSportmateTheme();

  return (
    <TextInput
      placeholderTextColor={theme.faint}
      style={{
        height: 52,
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: theme.border,
        backgroundColor: theme.surfaceRaised,
        color: theme.ink,
        paddingHorizontal: 16,
        fontSize: 15,
        fontWeight: '500',
      }}
      {...props}
    />
  );
}
