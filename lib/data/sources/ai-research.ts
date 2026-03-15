import type { Source } from "@/lib/types/source";

export const aiResearchSources: Source[] = [
  { id: "arxiv", name_en: "arXiv", name_zh: "arXiv", base_url: "https://arxiv.org", source_type: "preprint", trust_tier: "primary", category: "ai_research", language_availability: "en", venue_type: "preprint" },
  { id: "neurips", name_en: "NeurIPS", name_zh: "NeurIPS", base_url: "https://neurips.cc", source_type: "journal", trust_tier: "primary", category: "ai_research", language_availability: "en", venue_type: "conference" },
  { id: "icml", name_en: "ICML", name_zh: "ICML", base_url: "https://icml.cc", source_type: "journal", trust_tier: "primary", category: "ai_research", language_availability: "en", venue_type: "conference" },
  { id: "iclr", name_en: "ICLR", name_zh: "ICLR", base_url: "https://iclr.cc", source_type: "journal", trust_tier: "primary", category: "ai_research", language_availability: "en", venue_type: "conference" },
  { id: "aaai", name_en: "AAAI", name_zh: "AAAI", base_url: "https://aaai.org", source_type: "journal", trust_tier: "primary", category: "ai_research", language_availability: "en", venue_type: "conference" },
  { id: "ijcai", name_en: "IJCAI", name_zh: "IJCAI", base_url: "https://ijcai.org", source_type: "journal", trust_tier: "primary", category: "ai_research", language_availability: "en", venue_type: "conference" },
  { id: "acl", name_en: "ACL", name_zh: "ACL", base_url: "https://aclanthology.org", source_type: "journal", trust_tier: "primary", category: "ai_research", language_availability: "en", venue_type: "conference" },
  { id: "jmlr", name_en: "JMLR", name_zh: "JMLR", base_url: "https://jmlr.org", source_type: "journal", trust_tier: "primary", category: "ai_research", language_availability: "en", venue_type: "journal" },
  { id: "nature", name_en: "Nature", name_zh: "自然", base_url: "https://nature.com", source_type: "journal", trust_tier: "primary", category: "ai_research", language_availability: "en", venue_type: "journal" },
  { id: "science", name_en: "Science", name_zh: "科学", base_url: "https://science.org", source_type: "journal", trust_tier: "primary", category: "ai_research", language_availability: "en", venue_type: "journal" },
];
