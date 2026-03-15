"use client";

import { create } from "zustand";
import { loadFavoriteIds, saveFavoriteIds } from "./persistence";

interface FavoritesState {
  favoriteIds: string[];
  hydrated: boolean;
  toggle: (id: string) => void;
  has: (id: string) => boolean;
  hydrate: () => void;
  setFavoriteIds: (ids: string[]) => void;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteIds: [],
  hydrated: false,

  toggle: (id: string) => {
    set((state) => {
      const set = new Set(state.favoriteIds);
      if (set.has(id)) set.delete(id);
      else set.add(id);
      const next = Array.from(set);
      saveFavoriteIds(next);
      return { favoriteIds: next };
    });
  },

  has: (id: string) => get().favoriteIds.includes(id),

  hydrate: () => {
    if (get().hydrated) return;
    const ids = loadFavoriteIds();
    set({ favoriteIds: ids, hydrated: true });
  },

  setFavoriteIds: (ids: string[]) => {
    set({ favoriteIds: ids });
    saveFavoriteIds(ids);
  },
}));
