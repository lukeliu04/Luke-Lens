"use client";

import { useState, useEffect } from "react";
import { Link } from "@/lib/navigation";
import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";
import type { ContentItem } from "@/lib/types/content";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FavoriteButton } from "@/components/favorites/FavoriteButton";
import { format, formatDistanceToNow } from "date-fns";
import { enUS, zhCN } from "date-fns/locale";
import { cn } from "@/lib/utils/cn";

interface ItemCardProps {
  item: ContentItem;
  showCategory?: boolean;
}

const BADGE_KEYS = [
  "must_read",
  "high_signal",
  "research_breakthrough",
  "policy_relevant",
  "clinical_family_relevance",
  "industry_defining",
] as const;

export function ItemCard({ item, showCategory = true }: ItemCardProps) {
  const locale = useLocale();
  const t = useTranslations("badges");
  const [mounted, setMounted] = useState(false);
  const isZh = locale === "zh";
  const title = isZh && item.title_zh?.trim() ? item.title_zh : item.title_en;
  const summary = isZh && item.summary_zh?.trim() ? item.summary_zh : item.summary_en;
  const dateLocale = isZh ? zhCN : enUS;
  const publishDate = new Date(item.publish_date);
  useEffect(() => setMounted(true), []);
  const dateStr = mounted
    ? formatDistanceToNow(publishDate, { addSuffix: true, locale: dateLocale })
    : format(publishDate, "MMM d, yyyy", { locale: dateLocale });

  return (
    <Card
      className={cn(
        "overflow-hidden transition-shadow hover:shadow-md",
        item.content_type === "news"
          ? "border-l-4 border-l-accent/50 bg-card-news"
          : "border-l-4 border-l-primary/40 bg-card-research"
      )}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
        <div className="min-w-0 flex-1 space-y-1">
          <Link
            href={`/item/${item.id}`}
            className="font-semibold leading-tight text-foreground hover:text-accent hover:underline"
          >
            {title}
          </Link>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span>{item.source_name}</span>
            <span>·</span>
            <time dateTime={item.publish_date}>{dateStr}</time>
            {showCategory && item.category_main === "developmental_science" && item.category_sub && (
              <>
                <span>·</span>
                <span className="capitalize">{item.category_sub.replace("_", " ")}</span>
              </>
            )}
          </div>
        </div>
        <FavoriteButton itemId={item.id} />
      </CardHeader>
      <CardContent className="space-y-2 pt-0">
        <p className="line-clamp-2 text-sm text-muted-foreground">{summary}</p>
        <div className="flex flex-wrap items-center gap-2">
          {item.badges.slice(0, 2).map((key) =>
            BADGE_KEYS.includes(key) ? (
              <Badge key={key} variant="secondary" className="text-xs">
                {t(key)}
              </Badge>
            ) : null
          )}
          <span className="text-xs text-muted-foreground">
            Score: {item.quality_score}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
