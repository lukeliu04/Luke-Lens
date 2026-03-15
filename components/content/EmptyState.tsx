import { useTranslations } from "next-intl";
import { FileQuestion } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  const t = useTranslations("empty");
  const tFav = useTranslations("favorites");

  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 px-6 py-16 text-center">
      <FileQuestion className="h-12 w-12 text-muted-foreground" />
      <h3 className="mt-4 font-semibold text-foreground">
        {title ?? tFav("emptyTitle")}
      </h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        {description ?? tFav("emptyDesc")}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{t("tryAdjusting")}</p>
    </div>
  );
}
