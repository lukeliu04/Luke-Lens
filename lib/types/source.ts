export type TrustTier = "primary" | "secondary";

export type SourceType =
  | "blog"
  | "news"
  | "journal"
  | "institution"
  | "preprint";

export type SourceCategory =
  | "ai_news"
  | "ai_research"
  | "dev_science_news"
  | "dev_science_research";

export type VenueType = "journal" | "conference" | "preprint" | null;

export type LanguageAvailability = "en" | "en_zh";

export interface Source {
  id: string;
  name_en: string;
  name_zh: string;
  base_url: string;
  source_type: SourceType;
  trust_tier: TrustTier;
  category: SourceCategory;
  language_availability: LanguageAvailability;
  venue_type?: VenueType;
}
