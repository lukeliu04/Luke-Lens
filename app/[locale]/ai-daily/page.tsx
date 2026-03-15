import { getAiItems } from "@/lib/data/mock-items";
import { AiDailyClient } from "./AiDailyClient";

export default function AiDailyPage() {
  const items = getAiItems();
  return <AiDailyClient initialItems={items} />;
}
