import { describe, it, expect } from 'vitest';
import { weightedForecast } from '@/analytics_core/salesFunnelWeighted';
import { addMoney } from '@/analytics_core/money';

describe('revenue suite 016', () => {
  it('weighted forecast', () => {
    const f = weightedForecast([{stage:'s1', amount:1000, probability:0.5},{stage:'s2', amount:2000, probability:0.8}]);
    expect(f).toBe(2100);
  });
  it('money precision', () => {
    expect(addMoney(0.1, 0.2)).toBe(0.3);
  });
});
