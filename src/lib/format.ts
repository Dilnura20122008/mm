// SSR-safe price formatting (no locale dependence)
export function formatPrice(n: number): string {
  const s = Math.round(n).toString();
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
