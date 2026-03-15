import { getDevScienceItems } from "@/lib/data/items";
import { DevScienceDailyClient } from "./DevScienceDailyClient";

export default async function DevelopmentalSciencePage() {
  const items = await getDevScienceItems();
  return <DevScienceDailyClient initialItems={items} />;
}
