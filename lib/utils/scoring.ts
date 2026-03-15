import type { ContentItem, ContentType, BadgeKey } from "@/lib/types/content";

const NEWS_WEIGHTS = {
  credibility: 0.28,
  evidence: 0.22,
  impact: 0.28,
  recency: 0.22,
} as const;

const RESEARCH_WEIGHTS = {
  credibility: 0.22,
  rigor: 0.18,
  evidence: 0.2,
  impact: 0.22,
  recency: 0.18,
} as const;

export function computeQualityScore(
  item: Pick<
    ContentItem,
    "content_type" | "credibility_score" | "evidence_score" | "impact_score" | "recency_score" | "rigor_score"
  >
): number {
  if (item.content_type === "research" && item.rigor_score != null) {
    const r = RESEARCH_WEIGHTS;
    return Math.round(
      item.credibility_score * r.credibility +
        item.rigor_score * r.rigor +
        item.evidence_score * r.evidence +
        item.impact_score * r.impact +
        item.recency_score * r.recency
    );
  }
  const n = NEWS_WEIGHTS;
  return Math.round(
    item.credibility_score * n.credibility +
      item.evidence_score * n.evidence +
      item.impact_score * n.impact +
      item.recency_score * n.recency
  );
}

export function getBadges(item: {
  content_type: ContentType;
  quality_score: number;
  credibility_score: number;
  rigor_score?: number;
  evidence_score: number;
  impact_score: number;
  category_main: "ai" | "developmental_science";
  tags: string[];
}): BadgeKey[] {
  const badges: BadgeKey[] = [];
  const { quality_score, impact_score, rigor_score, tags, content_type, category_main } = item;

  if (quality_score >= 90 && impact_score >= 85) badges.push("must_read");
  if (quality_score >= 80 && quality_score < 90) badges.push("high_signal");
  if (
    content_type === "research" &&
    (rigor_score ?? 0) >= 85 &&
    impact_score >= 80
  )
    badges.push("research_breakthrough");
  if (
    tags.some((t) => /policy|regulation|law|government/i.test(t))
  )
    badges.push("policy_relevant");
  if (
    category_main === "developmental_science" &&
    tags.some((t) => /clinical|family|parent|intervention|therapy/i.test(t))
  )
    badges.push("clinical_family_relevance");
  if (
    item.category_main === "ai" &&
    impact_score >= 88 &&
    tags.some((t) => /industry|product|release|scale/i.test(t))
  )
    badges.push("industry_defining");

  return badges;
}

export function assignQualityAndBadges<T extends ContentItem>(item: T): T {
  const quality_score = computeQualityScore(item);
  const badges = getBadges({
    content_type: item.content_type,
    quality_score,
    credibility_score: item.credibility_score,
    rigor_score: item.rigor_score,
    evidence_score: item.evidence_score,
    impact_score: item.impact_score,
    category_main: item.category_main,
    tags: item.tags,
  });
  return { ...item, quality_score, badges };
}
