import { Link } from "@/lib/navigation";
import { getTranslations } from "next-intl/server";
import { SectionCard } from "@/components/layout/SectionCard";
import { ItemCard } from "@/components/content/ItemCard";
import { Button } from "@/components/ui/button";
import { getTopHighlights } from "@/lib/data/items";
import { Heart } from "lucide-react";

export default async function HomePage() {
  const t = await getTranslations("home");
  const { ai, dev } = await getTopHighlights(3, 3);

  return (
    <div className="space-y-12">
      <section className="flex flex-col gap-4 text-center md:flex-row md:items-start md:justify-between md:text-left">
        <div className="space-y-4 md:max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            {t("title")}
          </h1>
          {t("subtitle") ? (
            <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
          ) : null}
          <p className="text-muted-foreground">{t("intro")}</p>
        </div>
        <Button variant="outline" size="sm" asChild className="shrink-0">
          <Link href="/favorites" className="inline-flex items-center gap-2">
            <Heart className="h-4 w-4" />
            {t("quickFavorites")}
          </Link>
        </Button>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <SectionCard
          href="/ai-daily"
          title={t("aiDailyCardTitle")}
          description={t("aiDailyCardDesc")}
          linkLabel={t("viewDailyBriefing")}
        />
        <SectionCard
          href="/developmental-science"
          title={t("devScienceCardTitle")}
          description={t("devScienceCardDesc")}
          linkLabel={t("viewDailyBriefing")}
        />
      </section>

      <section className="space-y-6">
        <h2 className="text-xl font-semibold">{t("todaysHighlights")}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-muted-foreground">AI Daily</h3>
              <Button variant="link" size="sm" asChild>
                <Link href="/ai-daily">{t("viewAll")}</Link>
              </Button>
            </div>
            <div className="space-y-3">
              {ai.map((item) => (
                <ItemCard key={item.id} item={item} showCategory={false} />
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-muted-foreground">
                Developmental Science Daily
              </h3>
              <Button variant="link" size="sm" asChild>
                <Link href="/developmental-science">{t("viewAll")}</Link>
              </Button>
            </div>
            <div className="space-y-3">
              {dev.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
