import type { Source } from "@/lib/types/source";

export const devScienceNewsSources: Source[] = [
  { id: "nih", name_en: "NIH", name_zh: "美国国立卫生研究院", base_url: "https://nih.gov", source_type: "institution", trust_tier: "primary", category: "dev_science_news", language_availability: "en" },
  { id: "nimh", name_en: "NIMH", name_zh: "美国国家心理健康研究所", base_url: "https://nimh.nih.gov", source_type: "institution", trust_tier: "primary", category: "dev_science_news", language_availability: "en" },
  { id: "nichd", name_en: "NICHD", name_zh: "美国国家儿童健康与人类发展研究所", base_url: "https://nichd.nih.gov", source_type: "institution", trust_tier: "primary", category: "dev_science_news", language_availability: "en" },
  { id: "cdc", name_en: "CDC", name_zh: "美国疾控中心", base_url: "https://cdc.gov", source_type: "institution", trust_tier: "primary", category: "dev_science_news", language_availability: "en" },
  { id: "nature-news-ds", name_en: "Nature News", name_zh: "自然·新闻", base_url: "https://nature.com/news", source_type: "news", trust_tier: "primary", category: "dev_science_news", language_availability: "en" },
  { id: "science-aaas", name_en: "Science / AAAS", name_zh: "科学/美国科学促进会", base_url: "https://science.org", source_type: "news", trust_tier: "primary", category: "dev_science_news", language_availability: "en" },
  { id: "srcd", name_en: "SRCD", name_zh: "儿童发展研究学会", base_url: "https://srcd.org", source_type: "institution", trust_tier: "primary", category: "dev_science_news", language_availability: "en" },
  { id: "insar", name_en: "INSAR", name_zh: "国际自闭症研究学会", base_url: "https://autism-insar.org", source_type: "institution", trust_tier: "primary", category: "dev_science_news", language_availability: "en" },
  { id: "acamh", name_en: "ACAMH", name_zh: "儿童与青少年心理健康协会", base_url: "https://acamh.org", source_type: "institution", trust_tier: "primary", category: "dev_science_news", language_availability: "en" },
  { id: "apa", name_en: "APA", name_zh: "美国心理学会", base_url: "https://apa.org", source_type: "institution", trust_tier: "primary", category: "dev_science_news", language_availability: "en" },
];
