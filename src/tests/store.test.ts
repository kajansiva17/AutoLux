import { beforeEach, describe, expect, it } from 'vitest';
import { useAppStore } from '../store/useAppStore';

describe('application state', () => {
  beforeEach(() => useAppStore.setState({ favourites: [], compare: [], configurations: [], recent: [] }));
  it('does not duplicate favourites', () => {
    useAppStore.getState().toggleFavourite('one');
    useAppStore.getState().toggleFavourite('one');
    expect(useAppStore.getState().favourites).toEqual([]);
  });
  it('enforces the four vehicle comparison limit', () => {
    ['1','2','3','4'].forEach(id => expect(useAppStore.getState().toggleCompare(id)).toBe(true));
    expect(useAppStore.getState().toggleCompare('5')).toBe(false);
    expect(useAppStore.getState().compare).toHaveLength(4);
  });
});
