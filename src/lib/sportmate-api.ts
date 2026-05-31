import Constants from 'expo-constants';
import { Platform } from 'react-native';

import type { SportmateAppData } from '@/types/sportmate';

const configuredApiBaseUrl = process.env.EXPO_PUBLIC_API_URL;

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.replace(/\/+$/, '');
}

function resolveExpoHost(): string | null {
  const hostUri = Constants.expoConfig?.hostUri ?? Constants.expoGoConfig?.debuggerHost ?? null;
  return hostUri?.split(':')[0] ?? null;
}

export function getSportmateApiBaseUrl(): string {
  if (configuredApiBaseUrl?.trim()) {
    return normalizeBaseUrl(configuredApiBaseUrl.trim());
  }

  if (Platform.OS === 'web') {
    return 'http://localhost:4000';
  }

  const resolvedHost = resolveExpoHost() ?? (Platform.OS === 'android' ? '10.0.2.2' : '127.0.0.1');
  return `http://${resolvedHost}:4000`;
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${getSportmateApiBaseUrl()}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    const message =
      typeof payload?.error === 'string'
        ? payload.error
        : `SportMate API request failed with status ${response.status}.`;
    throw new ApiError(message, response.status);
  }

  return (await response.json()) as T;
}

export async function fetchSportmateAppData(): Promise<SportmateAppData> {
  return requestJson<SportmateAppData>('/api/app-data');
}
