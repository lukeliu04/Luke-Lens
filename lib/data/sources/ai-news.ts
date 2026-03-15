import type { Source } from "@/lib/types/source";

export const aiNewsSources: Source[] = [
  { id: "openai-blog", name_en: "OpenAI Blog", name_zh: "OpenAI 博客", base_url: "https://openai.com/blog", source_type: "blog", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "google-deepmind", name_en: "Google DeepMind", name_zh: "Google DeepMind", base_url: "https://deepmind.google", source_type: "blog", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "anthropic", name_en: "Anthropic", name_zh: "Anthropic", base_url: "https://anthropic.com/news", source_type: "blog", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "meta-ai", name_en: "Meta AI", name_zh: "Meta AI", base_url: "https://ai.meta.com/blog", source_type: "blog", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "google-research", name_en: "Google Research", name_zh: "Google 研究", base_url: "https://research.google/blog", source_type: "blog", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "microsoft-research", name_en: "Microsoft Research", name_zh: "微软研究院", base_url: "https://www.microsoft.com/en-us/research/blog", source_type: "blog", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "nvidia-blog", name_en: "NVIDIA Blog", name_zh: "NVIDIA 博客", base_url: "https://blogs.nvidia.com", source_type: "blog", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "reuters", name_en: "Reuters", name_zh: "路透社", base_url: "https://reuters.com", source_type: "news", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "ap", name_en: "Associated Press", name_zh: "美联社", base_url: "https://apnews.com", source_type: "news", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "ft", name_en: "Financial Times", name_zh: "金融时报", base_url: "https://ft.com", source_type: "news", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "economist", name_en: "The Economist", name_zh: "经济学人", base_url: "https://economist.com", source_type: "news", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "nature-news", name_en: "Nature News", name_zh: "自然·新闻", base_url: "https://nature.com/news", source_type: "news", trust_tier: "primary", category: "ai_news", language_availability: "en" },
  { id: "mit-tr", name_en: "MIT Technology Review", name_zh: "MIT 科技评论", base_url: "https://technologyreview.com", source_type: "news", trust_tier: "secondary", category: "ai_news", language_availability: "en" },
];
