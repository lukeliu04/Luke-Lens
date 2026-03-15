"use client";

import { useMemo, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import type { ContentItem } from "@/lib/types/content";
import { ItemCard } from "@/components/content/ItemCard";
import { FilterBar, type ContentTypeFilter, type SortOption } from "@/components/content/FilterBar";
import { TopicChips, type DevScienceTopic } from "@/components/content/TopicChips";
import { EmptyState } from "@/components/content/EmptyState";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ITEMS_PER_PAGE = 20;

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
  const tPagination = useTranslations("pagination");
  const [typeFilter, setTypeFilter] = useState<ContentTypeFilter>("all");
  const [topicFilter, setTopicFilter] = useState<DevScienceTopic>("all");
  const [sort, setSort] = useState<SortOption>("newest");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => filterAndSort(initialItems, typeFilter, topicFilter, sort, search),
    [initialItems, typeFilter, topicFilter, sort, search]
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE) || 1;
  const paginatedItems = useMemo(
    () =>
      filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE),
    [filtered, page]
  );

  useEffect(() => {
    setPage(1);
  }, [typeFilter, topicFilter, sort, search]);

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
        <>
          <ul className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
            {paginatedItems.map((item) => (
              <li key={item.id}>
                <ItemCard item={item} />
              </li>
            ))}
          </ul>
          <nav
            className="flex flex-wrap items-center justify-between gap-4 border-t pt-6"
            aria-label="Pagination"
          >
            <p className="text-sm text-muted-foreground">
              {tPagination("showing", {
                from: (page - 1) * ITEMS_PER_PAGE + 1,
                to: Math.min(page * ITEMS_PER_PAGE, filtered.length),
                total: filtered.length,
              })}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(1)}
                disabled={page <= 1}
                className="gap-1"
              >
                {tPagination("first")}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="gap-1"
              >
                <ChevronLeft className="h-4 w-4" />
                {tPagination("previous")}
              </Button>
              <Select
                value={String(page)}
                onValueChange={(v) => setPage(Number(v))}
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder={tPagination("goToPage")} />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (p) => (
                      <SelectItem key={p} value={String(p)}>
                        {tPagination("goToPage")} {p}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="gap-1"
              >
                {tPagination("next20")}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
