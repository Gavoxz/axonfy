// ─────────────────────────────────────────────
// Application-wide constants
// ─────────────────────────────────────────────

/** IndexedDB keys — keep in sync with db.ts */
export const K_PROFILE = 'axonfy:profile';
export const K_TRANSACTIONS = 'axonfy:transactions';
export const K_GOALS = 'axonfy:goals';

/** Default expense / income categories shown to new users */
export const DEFAULT_CATEGORIES: string[] = [
  'Casa',
  'Alimentação',
  'Transporte',
  'Saúde',
  'Educação',
  'Assinaturas',
  'Lazer',
  'Compras',
  'Investimentos',
  'Outros',
];
