"use client";

import { useLocale } from "next-intl";
import { usePathname } from "@/lib/navigation";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";

const LOCALE_LABELS: Record<"en" | "zh", string> = {
  en: "EN",
  zh: "中文",
};

function getPathnameWithoutLocale(pathname: string, locales: readonly string[]): string {
  const segment = pathname.replace(/^\//, "").split("/")[0] ?? "";
  if (locales.includes(segment)) {
    const without = pathname.slice(segment.length + 1);
    return without.startsWith("/") ? without : `/${without}`;
  }
  return pathname;
}

export function LanguageSwitcher() {
  const locale = useLocale() as "en" | "zh";
  const pathname = usePathname();
  const [isPending, setIsPending] = useState(false);
  const t = useTranslations("common");
  const pathnameWithoutLocale = getPathnameWithoutLocale(pathname, ["en", "zh"]) || "/";
  const nextLocale: "en" | "zh" = locale === "en" ? "zh" : "en";

  function toggleLocale() {
    if (isPending) return;
    setIsPending(true);
    const path =
      pathnameWithoutLocale === "/"
        ? `/${nextLocale}`
        : `/${nextLocale}${pathnameWithoutLocale}`;
    window.location.assign(path);
  }

  return (
    <button
      type="button"
      onClick={toggleLocale}
      disabled={isPending}
      aria-label={t("language")}
      title={`${LOCALE_LABELS[locale]} / ${LOCALE_LABELS[nextLocale]}`}
      className={cn(
        "inline-flex h-7 w-[5.25rem] overflow-hidden rounded-full border border-border bg-muted/50 text-xs font-medium transition-colors",
        "hover:bg-muted/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50"
      )}
    >
      <span
        className={cn(
          "flex flex-1 items-center justify-center py-1 transition-colors",
          locale === "en" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
        )}
      >
        {LOCALE_LABELS.en}
      </span>
      <span
        className={cn(
          "flex flex-1 items-center justify-center py-1 transition-colors",
          locale === "zh" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
        )}
      >
        {LOCALE_LABELS.zh}
      </span>
    </button>
  );
}
