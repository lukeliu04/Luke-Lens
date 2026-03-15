export type CategoryMain = "ai" | "developmental_science";

export type CategorySub =
  | "autism"
  | "neuroscience"
  | "child_development"
  | "child_psychology"
  | null;

export type ContentType = "news" | "research";

export type BadgeKey =
  | "must_read"
  | "high_signal"
  | "research_breakthrough"
  | "policy_relevant"
  | "clinical_family_relevance"
  | "industry_defining";

export interface ContentItem {
  id: string;
  title_en: string;
  title_zh: string;
  summary_en: string;
  summary_zh: string;
  why_it_matters_en: string;
  why_it_matters_zh: string;
  category_main: CategoryMain;
  category_sub: CategorySub;
  content_type: ContentType;
  source_id: string;
  source_name: string;
  source_type: string;
  source_url: string;
  publish_date: string; // ISO
  credibility_score: number;
  rigor_score?: number; // research only
  evidence_score: number;
  impact_score: number;
  recency_score: number;
  quality_score: number;
  badges: BadgeKey[];
  selected_reason?: string;
  tags: string[];
  original_url: string;
}

export type ContentItemMap = Record<string, ContentItem>;
