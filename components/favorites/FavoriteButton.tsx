"use client";

import { useFavoritesStore } from "@/lib/favorites/store";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface FavoriteButtonProps {
  itemId: string;
  className?: string;
  size?: "default" | "sm" | "lg" | "icon";
}

export function FavoriteButton({ itemId, className, size = "icon" }: FavoriteButtonProps) {
  const hydrated = useFavoritesStore((s) => s.hydrated);
  const has = useFavoritesStore((s) => s.has(itemId));
  const toggle = useFavoritesStore((s) => s.toggle);
  const isFavorited = hydrated && has;

  return (
    <Button
      variant="ghost"
      size={size}
      className={cn(isFavorited && "text-accent", className)}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(itemId);
      }}
      aria-pressed={isFavorited}
      aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
    >
      <Star className={cn("h-4 w-4", isFavorited && "fill-current")} />
    </Button>
  );
}
