import { useEffect } from 'react';
import { loadKey } from '@/services/db';
import { K_PROFILE, K_TRANSACTIONS, K_GOALS } from '@/utils/constants';
import { useAppStore } from '@/store/appStore';
import type { Profile, Transaction, Goal } from '@/types';

/**
 * Bootstraps the app on mount by loading all data from IndexedDB and
 * hydrating the Zustand store. Must be called once from AppShell.
 */
export function useAppData(): void {
  useEffect(() => {
    (async () => {
      const [profile, transactions, goals] = await Promise.all([
        loadKey<Profile | null>(K_PROFILE, null),
        loadKey<Transaction[]>(K_TRANSACTIONS, []),
        loadKey<Goal[]>(K_GOALS, []),
      ]);
      useAppStore.setState({ profile, transactions, goals, loading: false });
    })();
  }, []);
}
