import Parser from "rss-parser";
import type { RawIngestItem } from "./pipeline";
import { runPipeline } from "./pipeline";
import type { ContentItem } from "@/lib/types/content";
import { FEED_SOURCES, ARXIV_CATEGORY, ARXIV_SOURCE } from "./feeds";

const parser = new Parser({
  timeout: 15000,
  headers: { "User-Agent": "CuratedIntelligence/1.0 (News Dashboard)" },
});

/** Parse a date string safely; return ISO string or now. */
function safePublishDate(raw: string | undefined): string {
  if (!raw || typeof raw !== "string") return new Date().toISOString();
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

/** Recency score from publish date: 100 for today, decay by day. */
function recencyScoreFromDate(isoDate: string): number {
  const published = new Date(isoDate);
  if (Number.isNaN(published.getTime())) return 75;
  const now = new Date();
  const diffMs = now.getTime() - published.getTime();
  const days = Math.floor(diffMs / (24 * 60 * 60 * 1000));
  const score = Math.max(50, 100 - days * 5);
  return Math.min(100, score);
}

/** Default scores by trust tier (primary vs secondary). */
function defaultScoresByTier(trustTier: "primary" | "secondary") {
  const base = trustTier === "primary" ? 88 : 76;
  return {
    credibility_score: base,
    evidence_score: base,
    impact_score: base,
  };
}

/** Generate a short stable id from url. */
function idFromUrl(url: string, prefix: string): string {
  const slug = url
    .replace(/^https?:\/\//i, "")
    .replace(/[^a-zA-Z0-9]/g, "-")
    .slice(0, 60);
  const hash = slug.split("").reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0);
  return `${prefix}-${Math.abs(hash).toString(36)}`;
}

/** Parse RSS feed and map entries to RawIngestItem. */
async function fetchRssFeed(source: (typeof FEED_SOURCES)[number]): Promise<RawIngestItem[]> {
  try {
    const feed = await parser.parseURL(source.feed_url);
    const scores = defaultScoresByTier(source.trust_tier);
    return (feed.items || []).map((entry) => {
      const link = entry.link || entry.guid || "";
      const publishDate = safePublishDate(entry.pubDate || entry.isoDate);
      const title = (entry.title || "Untitled").trim();
      const summary = entry.contentSnippet || entry.content?.replace(/<[^>]*>/g, "").slice(0, 500) || title;
      return {
        id: idFromUrl(link, source.id),
        title_en: title,
        title_zh: title,
        summary_en: summary,
        summary_zh: summary,
        why_it_matters_en: "From a trusted source in our curation list.",
        why_it_matters_zh: "来自我们精选列表的可信来源。",
        category_main: source.category_main,
        category_sub: null,
        content_type: source.content_type,
        source_id: source.id,
        source_name: source.name_en,
        source_type: source.source_type,
        source_url: source.source_url,
        publish_date: publishDate,
        credibility_score: scores.credibility_score,
        evidence_score: scores.evidence_score,
        impact_score: scores.impact_score,
        recency_score: recencyScoreFromDate(publishDate),
        tags: [],
        original_url: link,
      };
    });
  } catch (err) {
    console.error(`[ingest] RSS failed for ${source.id}:`, err);
    return [];
  }
}

/** Fetch arXiv API (XML) and map to RawIngestItem. */
async function fetchArxiv(): Promise<RawIngestItem[]> {
  const url = `https://export.arxiv.org/api/query?search_query=cat:${ARXIV_CATEGORY}&sortBy=submittedDate&sortOrder=descending&max_results=15`;
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/atom+xml" },
      next: { revalidate: 3600 },
    });
    const xml = await res.text();
    const items = parseArxivXml(xml);
    const scores = defaultScoresByTier(ARXIV_SOURCE.trust_tier);
    return items.map((entry) => ({
      id: idFromUrl(entry.id, ARXIV_SOURCE.id),
      title_en: entry.title,
      title_zh: entry.title,
      summary_en: entry.summary,
      summary_zh: entry.summary,
      why_it_matters_en: "Peer-reviewed preprint in AI; part of our research curation.",
      why_it_matters_zh: "AI 领域预印本，纳入研究精选。",
      category_main: ARXIV_SOURCE.category_main,
      category_sub: null,
      content_type: ARXIV_SOURCE.content_type,
      source_id: ARXIV_SOURCE.id,
      source_name: ARXIV_SOURCE.name_en,
      source_type: ARXIV_SOURCE.source_type,
      source_url: ARXIV_SOURCE.source_url,
      publish_date: entry.updated,
      credibility_score: scores.credibility_score,
      rigor_score: 82,
      evidence_score: scores.evidence_score,
      impact_score: scores.impact_score,
      recency_score: recencyScoreFromDate(entry.updated),
      tags: entry.categories,
      original_url: entry.id,
    }));
  } catch (err) {
    console.error("[ingest] arXiv failed:", err);
    return [];
  }
}

interface ArxivEntry {
  id: string;
  title: string;
  summary: string;
  updated: string;
  categories: string[];
}

/** Minimal arXiv Atom XML parse (no extra deps). */
function parseArxivXml(xml: string): ArxivEntry[] {
  const entries: ArxivEntry[] = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
  let m: RegExpExecArray | null;
  while ((m = entryRegex.exec(xml)) !== null) {
    const block = m[1];
    const id = /<id>([^<]+)<\/id>/.exec(block)?.[1]?.trim() || "";
    const title = /<title>([\s\S]*?)<\/title>/.exec(block)?.[1]?.replace(/&\w+;|&#\d+;/g, " ").trim() || "";
    const summary = /<summary>([\s\S]*?)<\/summary>/.exec(block)?.[1]?.replace(/<[^>]+>/g, "").replace(/&\w+;|&#\d+;/g, " ").trim().slice(0, 500) || "";
    const updated = /<updated>([^<]+)<\/updated>/.exec(block)?.[1]?.trim() || new Date().toISOString();
    const categories: string[] = [];
    const catRegex = /<category[^>]*term="([^"]+)"/g;
    let c: RegExpExecArray | null;
    while ((c = catRegex.exec(block)) !== null) categories.push(c[1]);
    entries.push({ id, title, summary, updated, categories });
  }
  return entries;
}

/** Run full ingestion: fetch all feeds + arXiv, normalize, run pipeline. Revalidate daily. */
export async function runIngest(): Promise<ContentItem[]> {
  const [rssItems, arxivItems] = await Promise.all([
    Promise.all(FEED_SOURCES.map(fetchRssFeed)).then((arr) => arr.flat()),
    fetchArxiv(),
  ]);
  const raw = [...rssItems, ...arxivItems];
  const deduped = dedupeByUrl(raw);
  return runPipeline(deduped);
}

function dedupeByUrl(items: RawIngestItem[]): RawIngestItem[] {
  const seen = new Set<string>();
  return items.filter((i) => {
    const key = i.original_url.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
