import { create } from 'zustand';
import type { Session, User } from '@supabase/supabase-js';
import { Platform } from 'react-native';

import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

import { getSupabaseRedirectUrl, hasSupabaseEnv, supabase } from '@/lib/supabase';
import { useSportmateStore } from '@/store/sportmate-store';

type SignUpResult = {
  needsEmailConfirmation: boolean;
};

type AuthStore = {
  error: string | null;
  initialized: boolean;
  isBusy: boolean;
  isConfigured: boolean;
  session: Session | null;
  user: User | null;
  clearError: () => void;
  completeAuthSession: (url: string) => Promise<boolean>;
  initialize: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  signUpWithEmail: (email: string, password: string) => Promise<SignUpResult>;
};

let initializePromise: Promise<void> | null = null;
let authStateSubscription: { unsubscribe: () => void } | null = null;
let linkingSubscription: { remove: () => void } | null = null;
const handledCodes = new Set<string>();

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return 'Something went wrong while talking to Supabase Auth.';
}

function pickFirst(value: string | string[] | null | undefined) {
  if (Array.isArray(value)) {
    return value[0] ?? null;
  }

  return value ?? null;
}

function syncSessionState(set: (partial: Partial<AuthStore>) => void, session: Session | null) {
  set({
    session,
    user: session?.user ?? null,
  });
}

function clearWebAuthQueryParams() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') {
    return;
  }

  const nextUrl = `${window.location.origin}${window.location.pathname}${window.location.hash}`;
  window.history.replaceState({}, '', nextUrl);
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  error: null,
  initialized: false,
  isBusy: false,
  isConfigured: hasSupabaseEnv,
  session: null,
  user: null,
  clearError() {
    set({ error: null });
  },
  async completeAuthSession(url) {
    if (!hasSupabaseEnv) {
      return false;
    }

    const { queryParams } = Linking.parse(url);
    const errorDescription = pickFirst(queryParams?.error_description as string | string[] | undefined);
    const errorCode = pickFirst(queryParams?.error as string | string[] | undefined);
    const authCode = pickFirst(queryParams?.code as string | string[] | undefined);

    if (errorDescription || errorCode) {
      const message = decodeURIComponent(errorDescription ?? errorCode ?? 'Google sign-in failed.');
      set({ error: message, isBusy: false });
      clearWebAuthQueryParams();
      return false;
    }

    if (!authCode || handledCodes.has(authCode)) {
      return false;
    }

    handledCodes.add(authCode);
    set({ error: null, isBusy: true });

    try {
      const { error } = await supabase.auth.exchangeCodeForSession(authCode);

      if (error) {
        throw error;
      }

      clearWebAuthQueryParams();
      return true;
    } catch (error) {
      handledCodes.delete(authCode);
      const message = getErrorMessage(error);
      set({ error: message });
      throw error;
    } finally {
      set({ isBusy: false });
    }
  },
  async initialize() {
    if (get().initialized) {
      return;
    }

    if (initializePromise) {
      return initializePromise;
    }

    set({
      error: hasSupabaseEnv
        ? null
        : 'Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY to your Expo env file to enable authentication.',
      isBusy: true,
      isConfigured: hasSupabaseEnv,
    });

    initializePromise = (async () => {
      if (!hasSupabaseEnv) {
        set({
          initialized: true,
          isBusy: false,
        });
        return;
      }

      if (!authStateSubscription) {
        const { data } = supabase.auth.onAuthStateChange((_event, session) => {
          syncSessionState(set, session);

          if (!session) {
            useSportmateStore.getState().resetAppData();
          }
        });

        authStateSubscription = data.subscription;
      }

      if (!linkingSubscription) {
        linkingSubscription = Linking.addEventListener('url', ({ url }) => {
          get()
            .completeAuthSession(url)
            .catch((error) => {
              set({ error: getErrorMessage(error) });
            });
        });
      }

      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) {
        try {
          await get().completeAuthSession(initialUrl);
        } catch {
          // The store already captured the human-readable auth error.
        }
      }

      const { data, error } = await supabase.auth.getSession();

      if (error) {
        throw error;
      }

      syncSessionState(set, data.session);
      set({
        initialized: true,
        isBusy: false,
      });
    })()
      .catch((error) => {
        set({
          error: getErrorMessage(error),
          initialized: true,
          isBusy: false,
        });
        throw error;
      })
      .finally(() => {
        initializePromise = null;
      });

    return initializePromise;
  },
  async signInWithEmail(email, password) {
    if (!hasSupabaseEnv) {
      throw new Error('Supabase environment variables are missing.');
    }

    set({ error: null, isBusy: true });

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        throw error;
      }
    } finally {
      set({ isBusy: false });
    }
  },
  async signInWithGoogle() {
    if (!hasSupabaseEnv) {
      throw new Error('Supabase environment variables are missing.');
    }

    const redirectTo = getSupabaseRedirectUrl();
    set({ error: null, isBusy: true });

    try {
      if (Platform.OS === 'web') {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo,
          },
        });

        if (error) {
          throw error;
        }

        return;
      }

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          skipBrowserRedirect: true,
        },
      });

      if (error) {
        throw error;
      }

      if (!data?.url) {
        throw new Error('Supabase did not return a Google auth URL.');
      }

      const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);

      if (result.type === 'success' && result.url) {
        await get().completeAuthSession(result.url);
      }
    } finally {
      set({ isBusy: false });
    }
  },
  async signOut() {
    if (!hasSupabaseEnv) {
      return;
    }

    set({ error: null, isBusy: true });

    try {
      const { error } = await supabase.auth.signOut({ scope: 'local' });

      if (error) {
        throw error;
      }

      useSportmateStore.getState().resetAppData();
      syncSessionState(set, null);
    } finally {
      set({ isBusy: false });
    }
  },
  async signUpWithEmail(email, password) {
    if (!hasSupabaseEnv) {
      throw new Error('Supabase environment variables are missing.');
    }

    set({ error: null, isBusy: true });

    try {
      const {
        data: { session },
        error,
      } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: getSupabaseRedirectUrl(),
        },
      });

      if (error) {
        throw error;
      }

      return {
        needsEmailConfirmation: !session,
      };
    } finally {
      set({ isBusy: false });
    }
  },
}));
