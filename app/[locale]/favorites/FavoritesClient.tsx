"use client";

import { useMemo, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import type { ContentItem } from "@/lib/types/content";
import { useFavoritesStore } from "@/lib/favorites/store";
import { ItemCard } from "@/components/content/ItemCard";
import { EmptyState } from "@/components/content/EmptyState";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SectionFilter = "all" | "ai" | "developmental_science";
type TypeFilter = "all" | "news" | "research";

interface FavoritesClientProps {
  allItems: ContentItem[];
}

export function FavoritesClient({ allItems }: FavoritesClientProps) {
  const t = useTranslations("favorites");
  const tCommon = useTranslations("common");
  const favoriteIds = useFavoritesStore((s) => s.favoriteIds);
  const hydrated = useFavoritesStore((s) => s.hydrated);

  const [sectionFilter, setSectionFilter] = useState<SectionFilter>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");

  const favoriteItems = useMemo(() => {
    const set = new Set(favoriteIds);
    return allItems.filter((i) => set.has(i.id));
  }, [allItems, favoriteIds]);

  const filtered = useMemo(() => {
    let out = favoriteItems;
    if (sectionFilter === "ai") out = out.filter((i) => i.category_main === "ai");
    else if (sectionFilter === "developmental_science")
      out = out.filter((i) => i.category_main === "developmental_science");
    if (typeFilter === "news") out = out.filter((i) => i.content_type === "news");
    else if (typeFilter === "research") out = out.filter((i) => i.content_type === "research");
    return out.sort(
      (a, b) => new Date(b.publish_date).getTime() - new Date(a.publish_date).getTime()
    );
  }, [favoriteItems, sectionFilter, typeFilter]);

  if (!hydrated) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">{t("title")}</h1>
      </header>

      {favoriteItems.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{t("filterBySection")}</span>
              <Select
                value={sectionFilter}
                onValueChange={(v) => setSectionFilter(v as SectionFilter)}
              >
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{tCommon("all")}</SelectItem>
                  <SelectItem value="ai">{tCommon("aiDaily")}</SelectItem>
                  <SelectItem value="developmental_science">
                    {tCommon("developmentalScience")}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{t("filterByType")}</span>
              <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as TypeFilter)}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{tCommon("all")}</SelectItem>
                  <SelectItem value="news">{tCommon("news")}</SelectItem>
                  <SelectItem value="research">{tCommon("research")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
            {filtered.map((item) => (
              <li key={item.id}>
                <ItemCard item={item} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
