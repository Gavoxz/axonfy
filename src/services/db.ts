/**
 * IndexedDB persistence layer using idb-keyval.
 *
 * - Replaces the original window.storage shim.
 * - Automatically migrates legacy localStorage data on first access.
 * - All functions are SSR-safe (no-op on the server).
 */

import { get, set } from 'idb-keyval';

/**
 * Load a value from IndexedDB, falling back to `fallback` when absent.
 * On the first run it also checks localStorage for a legacy value and
 * migrates it to IndexedDB automatically.
 */
export async function loadKey<T>(key: string, fallback: T): Promise<T> {
  if (typeof window === 'undefined') return fallback;

  try {
    const stored = await get<string>(key);

    // Found in IndexedDB — parse and return.
    if (stored !== undefined) {
      return JSON.parse(stored) as T;
    }

    // Not in IndexedDB — try legacy localStorage migration.
    const legacy = localStorage.getItem(key);
    if (legacy) {
      const parsed = JSON.parse(legacy) as T;
      await saveKey(key, parsed);       // migrate to IndexedDB
      localStorage.removeItem(key);     // clean up legacy copy
      return parsed;
    }

    return fallback;
  } catch {
    return fallback;
  }
}

/**
 * Persist a value to IndexedDB (JSON-serialised).
 */
export async function saveKey<T>(key: string, value: T): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    await set(key, JSON.stringify(value));
  } catch (e) {
    console.error('[AXONFY] IndexedDB save failed:', key, e);
  }
}
