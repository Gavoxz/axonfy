// ─────────────────────────────────────────────
// Core domain types for AXONFY
// ─────────────────────────────────────────────

export type Tab = 'dashboard' | 'extrato' | 'metas' | 'config';

export interface Profile {
  name: string;
  salary: number;
  payday: number;
  savingsGoalPct: number;
  tracksInvestments: boolean;
  categories: string[];
  createdAt: string;
}

export type TransactionStatus = 'Pago' | 'Pendente' | 'Atrasado';
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  type: TransactionType;
  name: string;
  category: string;
  value: number;
  date: string;
  recurring: boolean;
  status?: TransactionStatus;
  received?: boolean;
  installment?: boolean;
  installmentsTotal?: number;
  installmentsPaid?: number;
  tags?: string[];
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  deadline?: string;
  tags?: string[];
  pinned?: boolean;
}

export interface CategoryData {
  name: string;
  value: number;
}

export interface EvolutionPoint {
  month: string;
  patrimonio: number;
}
