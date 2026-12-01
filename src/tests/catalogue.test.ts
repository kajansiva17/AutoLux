import { describe, expect, it } from 'vitest';
import { brands, relatedVehicles, vehicles } from '../data/vehicles';

describe('catalogue', () => {
  it('contains unique IDs and slugs for at least sixteen vehicles', () => {
    expect(vehicles.length).toBeGreaterThanOrEqual(16);
    expect(new Set(vehicles.map(v => v.id)).size).toBe(vehicles.length);
    expect(new Set(vehicles.map(v => v.slug)).size).toBe(vehicles.length);
  });
  it('contains eight brands and valid prices', () => {
    expect(brands).toHaveLength(8);
    expect(vehicles.every(v => v.price > 0)).toBe(true);
  });
  it('calculates relevant vehicle recommendations', () => {
    const related = relatedVehicles(vehicles[0]);
    expect(related).toHaveLength(3);
    expect(related.every(v => v.id !== vehicles[0].id)).toBe(true);
  });
});
