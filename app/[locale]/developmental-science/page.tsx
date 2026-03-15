import { getDevScienceItems } from "@/lib/data/mock-items";
import { DevScienceDailyClient } from "./DevScienceDailyClient";

export default function DevelopmentalSciencePage() {
  const items = getDevScienceItems();
  return <DevScienceDailyClient initialItems={items} />;
}
