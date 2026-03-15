"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import type { ContentItem } from "@/lib/types/content";
import { ItemCard } from "@/components/content/ItemCard";
import { FilterBar, type ContentTypeFilter, type SortOption } from "@/components/content/FilterBar";
import { TopicChips, type DevScienceTopic } from "@/components/content/TopicChips";
import { EmptyState } from "@/components/content/EmptyState";

function filterAndSort(
  items: ContentItem[],
  typeFilter: ContentTypeFilter,
  topicFilter: DevScienceTopic,
  sort: SortOption,
  search: string
): ContentItem[] {
  let out = items;

  if (typeFilter === "news") out = out.filter((i) => i.content_type === "news");
  else if (typeFilter === "research") out = out.filter((i) => i.content_type === "research");

  if (topicFilter !== "all") {
    out = out.filter((i) => i.category_sub === topicFilter);
  }

  const q = search.trim().toLowerCase();
  if (q) {
    out = out.filter(
      (i) =>
        i.title_en.toLowerCase().includes(q) ||
        i.title_zh.includes(q) ||
        i.summary_en.toLowerCase().includes(q) ||
        i.summary_zh.includes(q) ||
        i.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (sort === "newest")
    out = [...out].sort(
      (a, b) => new Date(b.publish_date).getTime() - new Date(a.publish_date).getTime()
    );
  else if (sort === "quality")
    out = [...out].sort((a, b) => b.quality_score - a.quality_score);
  else if (sort === "impact")
    out = [...out].sort((a, b) => b.impact_score - a.impact_score);

  return out;
}

interface DevScienceDailyClientProps {
  initialItems: ContentItem[];
}

export function DevScienceDailyClient({ initialItems }: DevScienceDailyClientProps) {
  const t = useTranslations("devScience");
  const tEmpty = useTranslations("empty");
  const [typeFilter, setTypeFilter] = useState<ContentTypeFilter>("all");
  const [topicFilter, setTopicFilter] = useState<DevScienceTopic>("all");
  const [sort, setSort] = useState<SortOption>("newest");
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () => filterAndSort(initialItems, typeFilter, topicFilter, sort, search),
    [initialItems, typeFilter, topicFilter, sort, search]
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">{t("title")}</h1>
        <p className="text-muted-foreground">{t("description")}</p>
      </header>

      <FilterBar
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        sort={sort}
        onSortChange={setSort}
        search={search}
        onSearchChange={setSearch}
      />

      <TopicChips value={topicFilter} onChange={setTopicFilter} />

      {filtered.length === 0 ? (
        <EmptyState title={tEmpty("noResults")} description={tEmpty("tryAdjusting")} />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
          {filtered.map((item) => (
            <li key={item.id}>
              <ItemCard item={item} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
