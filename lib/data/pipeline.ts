import type { ContentItem, CategoryMain, ContentType } from "@/lib/types/content";
import { assignQualityAndBadges } from "@/lib/utils/scoring";

export interface RawIngestItem {
  id: string;
  title_en: string;
  title_zh: string;
  summary_en: string;
  summary_zh: string;
  why_it_matters_en: string;
  why_it_matters_zh: string;
  category_main: CategoryMain;
  category_sub?: ContentItem["category_sub"];
  content_type: ContentType;
  source_id: string;
  source_name: string;
  source_type: string;
  source_url: string;
  publish_date: string;
  credibility_score: number;
  rigor_score?: number;
  evidence_score: number;
  impact_score: number;
  recency_score: number;
  selected_reason?: string;
  tags: string[];
  original_url: string;
}

export function normalizeItem(raw: RawIngestItem): RawIngestItem {
  return {
    ...raw,
    publish_date: raw.publish_date,
    tags: raw.tags ?? [],
  };
}

export function classifyCategory(item: RawIngestItem): RawIngestItem {
  return item;
}

export function scoreItem(raw: RawIngestItem): ContentItem {
  const withScores = assignQualityAndBadges({
    ...raw,
    quality_score: 0,
    badges: [],
    category_sub: raw.category_sub ?? null,
  });
  return withScores;
}

export function selectTopItems(
  items: ContentItem[],
  limit: number
): ContentItem[] {
  return [...items]
    .sort((a, b) => b.quality_score - a.quality_score)
    .slice(0, limit);
}

export function runPipeline(rawItems: RawIngestItem[]): ContentItem[] {
  return rawItems
    .map(normalizeItem)
    .map(classifyCategory)
    .map(scoreItem);
}
