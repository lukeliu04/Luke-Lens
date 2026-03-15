"use client";

import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/navigation";
import type { ContentItem } from "@/lib/types/content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FavoriteButton } from "@/components/favorites/FavoriteButton";
import { format } from "date-fns";
import { enUS, zhCN } from "date-fns/locale";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const BADGE_KEYS = [
  "must_read",
  "high_signal",
  "research_breakthrough",
  "policy_relevant",
  "clinical_family_relevance",
  "industry_defining",
] as const;

interface ItemDetailProps {
  item: ContentItem;
}

export function ItemDetail({ item }: ItemDetailProps) {
  const locale = useLocale();
  const t = useTranslations("item");
  const tCommon = useTranslations("common");
  const tBadges = useTranslations("badges");
  const isZh = locale === "zh";
  const title = isZh && item.title_zh?.trim() ? item.title_zh : item.title_en;
  const summary = isZh && item.summary_zh?.trim() ? item.summary_zh : item.summary_en;
  const whyMatters = isZh && item.why_it_matters_zh?.trim() ? item.why_it_matters_zh : item.why_it_matters_en;
  const dateLocale = isZh ? zhCN : enUS;
  const dateStr = format(new Date(item.publish_date), "PPP", { locale: dateLocale });

  return (
    <article
      className={cn(
        "mx-auto max-w-3xl space-y-6 rounded-lg border px-6 py-6",
        item.content_type === "news"
          ? "border-l-4 border-l-accent/50 bg-card-news"
          : "border-l-4 border-l-primary/40 bg-card-research"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href={item.category_main === "ai" ? "/ai-daily" : "/developmental-science"}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t("backToList")}
          </Link>
        </Button>
        <FavoriteButton itemId={item.id} size="default" />
      </div>

      <header className="space-y-2">
        <h1 className="text-2xl font-bold leading-tight tracking-tight md:text-3xl">
          {title}
        </h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>{item.source_name}</span>
          <span>·</span>
          <time dateTime={item.publish_date}>{dateStr}</time>
          <span>·</span>
          <span>{tCommon("category")}: {item.category_main === "ai" ? tCommon("aiDaily") : tCommon("developmentalScience")}</span>
          {item.category_sub && (
            <>
              <span>·</span>
              <span className="capitalize">{item.category_sub.replace("_", " ")}</span>
            </>
          )}
          <span>·</span>
          <span>{t("type")}: {item.content_type === "news" ? tCommon("news") : tCommon("research")}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {item.badges.map((key) =>
            BADGE_KEYS.includes(key) ? (
              <Badge key={key} variant="secondary">
                {tBadges(key)}
              </Badge>
            ) : null
          )}
          <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium">
            {tCommon("qualityScore")}: {item.quality_score}
          </span>
        </div>
      </header>

      <div className="prose prose-stone dark:prose-invert max-w-none space-y-4">
        <section>
          <h2 className="text-lg font-semibold">{tCommon("source")} & summary</h2>
          <p className="text-muted-foreground">{summary}</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">{t("whyItMatters")}</h2>
          <p className="text-muted-foreground">{whyMatters}</p>
        </section>

        {item.selected_reason && (
          <section>
            <h2 className="text-lg font-semibold">{t("whySelected")}</h2>
            <p className="text-muted-foreground">{item.selected_reason}</p>
          </section>
        )}

        {item.tags.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold">{t("tags")}</h2>
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </section>
        )}

        <section>
          <Button asChild variant="outline">
            <a
              href={item.original_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              {t("originalLink")}
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </section>
      </div>
    </article>
  );
}
