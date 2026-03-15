"use client";

import { useEffect } from "react";
import { useFavoritesStore } from "@/lib/favorites/store";

export function FavoritesHydration() {
  const hydrate = useFavoritesStore((s) => s.hydrate);
  useEffect(() => {
    hydrate();
  }, [hydrate]);
  return null;
}
