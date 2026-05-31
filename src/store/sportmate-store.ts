import { create } from 'zustand';

import { fetchSportmateAppData } from '@/lib/sportmate-api';
import { emptySportmateData, type SportmateAppData } from '@/types/sportmate';

type SportmateStatus = 'idle' | 'loading' | 'ready' | 'error';

type SportmateStore = SportmateAppData & {
  error: string | null;
  hasLoaded: boolean;
  lastLoadedAt: string | null;
  resetAppData: () => void;
  status: SportmateStatus;
  fetchAppData: (force?: boolean) => Promise<void>;
  refreshAppData: () => Promise<void>;
};

export const useSportmateStore = create<SportmateStore>((set, get) => ({
  ...emptySportmateData,
  error: null,
  hasLoaded: false,
  lastLoadedAt: null,
  resetAppData() {
    set({
      ...emptySportmateData,
      error: null,
      hasLoaded: false,
      lastLoadedAt: null,
      status: 'idle',
    });
  },
  status: 'idle',
  async fetchAppData(force = false) {
    if (get().status === 'loading') {
      return;
    }

    if (get().hasLoaded && !force) {
      return;
    }

    const hadPreviousData = get().hasLoaded;
    set({ error: null, status: 'loading' });

    try {
      const data = await fetchSportmateAppData();
      set({
        ...data,
        error: null,
        hasLoaded: true,
        lastLoadedAt: new Date().toISOString(),
        status: 'ready',
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Unable to load SportMate data.',
        hasLoaded: hadPreviousData,
        status: 'error',
      });
      throw error;
    }
  },
  async refreshAppData() {
    await get().fetchAppData(true);
  },
}));
