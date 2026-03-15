import { notFound } from "next/navigation";
import { getItemById } from "@/lib/data/mock-items";
import { ItemDetail } from "@/components/content/ItemDetail";

interface ItemPageProps {
  params: Promise<{ id: string }>;
}

export default async function ItemPage({ params }: ItemPageProps) {
  const { id } = await params;
  const item = getItemById(id);
  if (!item) notFound();
  return <ItemDetail item={item} />;
}
