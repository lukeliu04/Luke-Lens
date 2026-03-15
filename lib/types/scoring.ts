import type { BadgeKey } from "./content";

export interface RawScores {
  credibility_score: number;
  rigor_score?: number;
  evidence_score: number;
  impact_score: number;
  recency_score: number;
}

export interface ScoredItem extends RawScores {
  quality_score: number;
  badges: BadgeKey[];
}

export type { BadgeKey };
