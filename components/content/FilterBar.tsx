"use client";

import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";

export type ContentTypeFilter = "all" | "news" | "research";
export type SortOption = "newest" | "quality" | "impact";

interface FilterBarProps {
  typeFilter: ContentTypeFilter;
  onTypeFilterChange: (v: ContentTypeFilter) => void;
  sort: SortOption;
  onSortChange: (v: SortOption) => void;
  search: string;
  onSearchChange: (v: string) => void;
}

export function FilterBar({
  typeFilter,
  onTypeFilterChange,
  sort,
  onSortChange,
  search,
  onSearchChange,
}: FilterBarProps) {
  const t = useTranslations("common");
  const tFilters = useTranslations("filters");

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          value={typeFilter}
          onValueChange={(v) => onTypeFilterChange(v as ContentTypeFilter)}
        >
          <TabsList>
            <TabsTrigger value="all">{tFilters("all")}</TabsTrigger>
            <TabsTrigger value="news">{tFilters("news")}</TabsTrigger>
            <TabsTrigger value="research">{tFilters("research")}</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">{t("sortBy")}</span>
          <Select value={sort} onValueChange={(v) => onSortChange(v as SortOption)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">{t("newest")}</SelectItem>
              <SelectItem value="quality">{t("highestQuality")}</SelectItem>
              <SelectItem value="impact">{t("highestImpact")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder={t("search")}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>
    </div>
  );
}
