// ─────────────────────────────────────────────
// Formatting utilities
// ─────────────────────────────────────────────

/**
 * Format a number as Brazilian Real currency.
 */
export function fmt(n: number): string {
  return (Number.isFinite(n) ? n : 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

/**
 * Generate a short unique ID.
 */
export function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/**
 * Return a greyscale hex colour for a given category index.
 */
export function categoryShade(i: number): string {
  const shades = ['#FFFFFF', '#D9D9D9', '#B8B8B8', '#979797', '#787878', '#5D5D5D'];
  return shades[i % shades.length];
}
