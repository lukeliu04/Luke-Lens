import { Header } from "@/components/layout/Header";
import { FavoritesHydration } from "@/components/providers/FavoritesHydration";
import { routing } from "@/lib/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <FavoritesHydration />
      <Header />
      <main className="container mx-auto max-w-5xl px-4 py-6">{children}</main>
    </>
  );
}
