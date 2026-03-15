import { getAllItems } from "@/lib/data/items";
import { FavoritesClient } from "./FavoritesClient";

export default async function FavoritesPage() {
  const allItems = await getAllItems();
  return <FavoritesClient allItems={allItems} />;
}
