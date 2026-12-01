import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Configuration } from '../domain/types';

interface AppState {
  theme: 'dark' | 'light'; favourites: string[]; compare: string[]; configurations: Configuration[]; recent: string[];
  toggleTheme: () => void; toggleFavourite: (id: string) => void; toggleCompare: (id: string) => boolean;
  clearCompare: () => void; saveConfiguration: (configuration: Configuration) => void; deleteConfiguration: (id: string) => void; view: (id: string) => void;
}

export const useAppStore = create<AppState>()(persist((set, get) => ({
  theme: 'dark', favourites: [], compare: [], configurations: [], recent: [],
  toggleTheme: () => set({ theme: get().theme === 'dark' ? 'light' : 'dark' }),
  toggleFavourite: (id) => set({ favourites: get().favourites.includes(id) ? get().favourites.filter((item) => item !== id) : [...get().favourites, id] }),
  toggleCompare: (id) => {
    const current = get().compare;
    if (current.includes(id)) { set({ compare: current.filter((item) => item !== id) }); return true; }
    if (current.length >= 4) return false;
    set({ compare: [...current, id] }); return true;
  },
  clearCompare: () => set({ compare: [] }),
  saveConfiguration: (configuration) => set({ configurations: [configuration, ...get().configurations] }),
  deleteConfiguration: (id) => set({ configurations: get().configurations.filter((item) => item.id !== id) }),
  view: (id) => set({ recent: [id, ...get().recent.filter((item) => item !== id)].slice(0, 5) }),
}), { name: 'autolux-v1' }));
