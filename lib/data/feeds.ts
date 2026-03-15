import type { CategoryMain, ContentType } from "@/lib/types/content";
import type { TrustTier } from "@/lib/types/source";

export interface FeedSource {
  id: string;
  name_en: string;
  name_zh: string;
  feed_url: string;
  source_type: string;
  source_url: string;
  category_main: CategoryMain;
  content_type: ContentType;
  trust_tier: TrustTier;
}

/**
 * RSS and API feed config for real-time ingestion.
 * Only includes feeds that return valid RSS (many company blogs don’t expose public RSS).
 * Add more at https://rss.app or similar if you find working feed URLs.
 */
export const FEED_SOURCES: FeedSource[] = [
  {
    id: "openai-blog",
    name_en: "OpenAI Blog",
    name_zh: "OpenAI 博客",
    feed_url: "https://openai.com/blog/rss.xml",
    source_type: "blog",
    source_url: "https://openai.com/blog",
    category_main: "ai",
    content_type: "news",
    trust_tier: "primary",
  },
  {
    id: "mit-tr",
    name_en: "MIT Technology Review",
    name_zh: "MIT 科技评论",
    feed_url: "https://www.technologyreview.com/feed/",
    source_type: "news",
    source_url: "https://technologyreview.com",
    category_main: "ai",
    content_type: "news",
    trust_tier: "secondary",
  },
  // The Verge – reliable RSS, often covers AI
  {
    id: "the-verge",
    name_en: "The Verge",
    name_zh: "The Verge",
    feed_url: "https://www.theverge.com/rss/index.xml",
    source_type: "news",
    source_url: "https://theverge.com",
    category_main: "ai",
    content_type: "news",
    trust_tier: "secondary",
  },
  // --- Developmental Science Daily (news) ---
  {
    id: "nih-news",
    name_en: "NIH News",
    name_zh: "美国国立卫生研究院新闻",
    feed_url: "https://www.nih.gov/news-releases/feed.xml",
    source_type: "institution",
    source_url: "https://www.nih.gov/news-events/news-releases",
    category_main: "developmental_science",
    content_type: "news",
    trust_tier: "primary",
  },
  {
    id: "science-news",
    name_en: "Science News",
    name_zh: "科学·新闻",
    feed_url: "https://www.science.org/rss/news_current.xml",
    source_type: "news",
    source_url: "https://www.science.org",
    category_main: "developmental_science",
    content_type: "news",
    trust_tier: "primary",
  },
];

/** arXiv API is used for AI research; not an RSS feed. Handled separately in ingest. */
export const ARXIV_CATEGORY = "cs.AI";
export const ARXIV_SOURCE = {
  id: "arxiv",
  name_en: "arXiv",
  name_zh: "arXiv",
  source_type: "preprint",
  source_url: "https://arxiv.org",
  category_main: "ai" as CategoryMain,
  content_type: "research" as ContentType,
  trust_tier: "primary" as TrustTier,
};
