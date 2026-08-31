// Money helper - avoid float drift
export function toCents(dollars: number): number {
  return Math.round(dollars * 100);
}
export function fromCents(cents: number): number {
  return cents / 100;
}
export function addMoney(a: number, b: number): number {
  return fromCents(toCents(a) + toCents(b));
}
export function formatMoney(n: number): string {
  return `$${n.toFixed(2)}`;
}
