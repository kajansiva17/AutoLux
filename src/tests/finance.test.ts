import { describe, expect, it } from 'vitest';
import { calculateFinance, ownershipAnnual } from '../services/finance';

describe('finance calculations', () => {
  it('calculates reducing-balance payment and closes the balance', () => {
    const result = calculateFinance({ price: 10_000_000, downPayment: 2_000_000, annualRate: 12, months: 60 });
    expect(result.principal).toBe(8_000_000);
    expect(result.monthlyPayment).toBeCloseTo(177_955.59, 1);
    expect(result.schedule).toHaveLength(60);
    expect(result.schedule.at(-1)?.balance).toBe(0);
  });
  it('supports zero interest', () => {
    const result = calculateFinance({ price: 1_200_000, downPayment: 0, annualRate: 0, months: 12 });
    expect(result.monthlyPayment).toBe(100_000);
    expect(result.totalInterest).toBeCloseTo(0, 4);
  });
  it('rejects invalid input', () => {
    expect(() => calculateFinance({ price: 100, downPayment: 101, annualRate: 10, months: 12 })).toThrow();
    expect(() => calculateFinance({ price: 100, downPayment: 0, annualRate: -1, months: 12 })).toThrow();
  });
  it('totals ownership costs', () => expect(ownershipAnnual(1, 2, 3, 4, 5)).toBe(15));
});
