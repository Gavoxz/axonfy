/**
 * Global Zustand store.
 *
 * Holds all application state (profile, transactions, goals, active tab,
 * sheet visibility) and provides actions that also persist to IndexedDB.
 */

import { create } from 'zustand';
import { Profile, Transaction, Goal, Tab } from '@/types';
import { saveKey } from '@/services/db';
import { K_TRANSACTIONS, K_GOALS, K_PROFILE } from '@/utils/constants';

// ── Sheet state shapes ────────────────────────────────────────────────────────

interface TxSheet {
  open: boolean;
  editing: Transaction | null;
}

interface GoalSheet {
  open: boolean;
  editing: Goal | null;
}

// ── Full store shape ──────────────────────────────────────────────────────────

interface AppState {
  // Data
  loading: boolean;
  profile: Profile | null;
  transactions: Transaction[];
  goals: Goal[];

  // Navigation
  tab: Tab;

  // Sheet visibility
  txSheet: TxSheet;
  goalSheet: GoalSheet;

  // Setters
  setLoading: (v: boolean) => void;
  setProfile: (p: Profile | null) => void;
  setTab: (t: Tab) => void;

  // Sheet actions
  openTxSheet: (editing?: Transaction) => void;
  closeTxSheet: () => void;
  openGoalSheet: (editing?: Goal) => void;
  closeGoalSheet: () => void;

  // Data actions (write-through to IndexedDB)
  saveTx: (tx: Transaction) => void;
  deleteTx: (tx: Transaction) => void;
  saveGoal: (g: Goal) => void;
  deleteGoal: (g: Goal) => void;
  updateProfile: (p: Profile) => void;
  clearAll: () => void;
}

// ── Store implementation ──────────────────────────────────────────────────────

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  loading: true,
  profile: null,
  transactions: [],
  goals: [],
  tab: 'dashboard',
  txSheet: { open: false, editing: null },
  goalSheet: { open: false, editing: null },

  // Setters
  setLoading: (v) => set({ loading: v }),
  setProfile: (p) => set({ profile: p }),
  setTab: (t) => set({ tab: t }),

  // Sheet actions
  openTxSheet: (editing) =>
    set({ txSheet: { open: true, editing: editing ?? null } }),
  closeTxSheet: () => set({ txSheet: { open: false, editing: null } }),
  openGoalSheet: (editing) =>
    set({ goalSheet: { open: true, editing: editing ?? null } }),
  closeGoalSheet: () => set({ goalSheet: { open: false, editing: null } }),

  // Transactions
  saveTx: (tx) => {
    const { transactions } = get();
    const exists = transactions.some((t) => t.id === tx.id);
    const next = exists
      ? transactions.map((t) => (t.id === tx.id ? tx : t))
      : [tx, ...transactions];
    set({ transactions: next });
    saveKey(K_TRANSACTIONS, next);
  },

  deleteTx: (tx) => {
    const next = get().transactions.filter((t) => t.id !== tx.id);
    set({ transactions: next });
    saveKey(K_TRANSACTIONS, next);
  },

  // Goals
  saveGoal: (g) => {
    const { goals } = get();
    const exists = goals.some((x) => x.id === g.id);
    const next = exists
      ? goals.map((x) => (x.id === g.id ? g : x))
      : [...goals, g];
    set({ goals: next });
    saveKey(K_GOALS, next);
  },

  deleteGoal: (g) => {
    const next = get().goals.filter((x) => x.id !== g.id);
    set({ goals: next });
    saveKey(K_GOALS, next);
  },

  // Profile
  updateProfile: (p) => {
    set({ profile: p });
    saveKey(K_PROFILE, p);
  },

  // Wipe everything
  clearAll: () => {
    set({ transactions: [], goals: [] });
    saveKey(K_TRANSACTIONS, []);
    saveKey(K_GOALS, []);
  },
}));
