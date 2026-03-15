import { unstable_cache } from "next/cache";
import { runIngest } from "./ingest";
import { mockItems, mockItemsById } from "./mock-items";
import type { ContentItem } from "@/lib/types/content";

const CACHE_KEY = "curated-content-items-v2";
const REVALIDATE_SECONDS = 86400; // 24 hours

async function fetchContentItems(): Promise<ContentItem[]> {
  try {
    return await runIngest();
  } catch (err) {
    console.error("[items] Ingest failed, using mock data:", err);
    return mockItems;
  }
}

/** Cached content items; revalidates every 24 hours so data updates daily. */
export async function getContentItems(): Promise<ContentItem[]> {
  return unstable_cache(fetchContentItems, [CACHE_KEY], {
    revalidate: REVALIDATE_SECONDS,
    tags: ["content-items"],
  })();
}

export async function getAiItems(): Promise<ContentItem[]> {
  const items = await getContentItems();
  return items.filter((i) => i.category_main === "ai");
}

export async function getDevScienceItems(): Promise<ContentItem[]> {
  const items = await getContentItems();
  const dev = items.filter((i) => i.category_main === "developmental_science");
  if (dev.length > 0) return dev;
  return mockItems.filter((i) => i.category_main === "developmental_science");
}

export async function getItemById(id: string): Promise<ContentItem | null> {
  const items = await getContentItems();
  const map = Object.fromEntries(items.map((item) => [item.id, item]));
  return map[id] ?? null;
}

export async function getTopHighlights(
  aiLimit = 3,
  devLimit = 3
): Promise<{ ai: ContentItem[]; dev: ContentItem[] }> {
  const [ai, dev] = await Promise.all([getAiItems(), getDevScienceItems()]);
  return {
    ai: ai.slice(0, aiLimit),
    dev: dev.slice(0, devLimit),
  };
}

/** All items as array (for favorites page). */
export async function getAllItems(): Promise<ContentItem[]> {
  return getContentItems();
}

/** Sync mock data for client components that need the full list (e.g. favorites lookup). */
export { mockItems, mockItemsById };
