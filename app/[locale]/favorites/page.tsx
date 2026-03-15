import { mockItems } from "@/lib/data/mock-items";
import { FavoritesClient } from "./FavoritesClient";

export default function FavoritesPage() {
  return <FavoritesClient allItems={mockItems} />;
}
