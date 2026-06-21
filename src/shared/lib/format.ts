/**
 * Format number as Russian currency string (without symbol).
 */
export function formatMoney(value: number): string {
  return value.toLocaleString('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

/**
 * Format number with Russian locale.
 */
export function formatNumber(value: number): string {
  return value.toLocaleString('ru-RU');
}

/**
 * Get ISO date string N days ago from today.
 */
export function getDateFrom(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().split('T')[0];
}
