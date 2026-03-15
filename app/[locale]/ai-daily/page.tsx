import { getAiItems } from "@/lib/data/items";
import { AiDailyClient } from "./AiDailyClient";

export default async function AiDailyPage() {
  const items = await getAiItems();
  return <AiDailyClient initialItems={items} />;
}
