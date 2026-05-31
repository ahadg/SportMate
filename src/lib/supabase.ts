import { AppState, Platform } from 'react-native';

import 'react-native-url-polyfill/auto';
import * as Linking from 'expo-linking';
import * as SecureStore from 'expo-secure-store';
import { createClient, processLock } from '@supabase/supabase-js';

type StorageAdapter = {
  getItem: (key: string) => Promise<string | null> | string | null;
  setItem: (key: string, value: string) => Promise<void> | void;
  removeItem: (key: string) => Promise<void> | void;
};

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim() ?? '';
const supabasePublishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? '';

export const hasSupabaseEnv = Boolean(supabaseUrl && supabasePublishableKey);
const resolvedSupabaseUrl = hasSupabaseEnv ? supabaseUrl : 'https://placeholder.supabase.co';
const resolvedSupabasePublishableKey = hasSupabaseEnv
  ? supabasePublishableKey
  : 'public-anon-key-placeholder';

function supportsWebStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

const webStorageAdapter: StorageAdapter = {
  getItem(key) {
    if (!supportsWebStorage()) {
      return null;
    }

    return window.localStorage.getItem(key);
  },
  setItem(key, value) {
    if (!supportsWebStorage()) {
      return;
    }

    window.localStorage.setItem(key, value);
  },
  removeItem(key) {
    if (!supportsWebStorage()) {
      return;
    }

    window.localStorage.removeItem(key);
  },
};

const secureStoreAdapter: StorageAdapter = {
  getItem(key) {
    return SecureStore.getItemAsync(key);
  },
  setItem(key, value) {
    return SecureStore.setItemAsync(key, value);
  },
  removeItem(key) {
    return SecureStore.deleteItemAsync(key);
  },
};

const storage = Platform.OS === 'web' ? webStorageAdapter : secureStoreAdapter;

export const supabase = createClient(resolvedSupabaseUrl, resolvedSupabasePublishableKey, {
  auth: {
    autoRefreshToken: true,
    detectSessionInUrl: false,
    flowType: 'pkce',
    lock: processLock,
    persistSession: true,
    storage,
  },
});

if (Platform.OS !== 'web' && hasSupabaseEnv) {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') {
      supabase.auth.startAutoRefresh();
    } else {
      supabase.auth.stopAutoRefresh();
    }
  });
}

export function getSupabaseRedirectUrl() {
  return Linking.createURL('/');
}
