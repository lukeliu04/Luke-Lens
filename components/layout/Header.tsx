"use client";

import { Link } from "@/lib/navigation";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Button } from "@/components/ui/button";

export function Header() {
  const t = useTranslations("common");

  const nav = [
    { href: "/", label: t("home") },
    { href: "/ai-daily", label: t("aiDaily") },
    { href: "/developmental-science", label: t("developmentalScience") },
    { href: "/favorites", label: t("favorites") },
  ] as const;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="font-semibold text-foreground no-underline hover:text-accent">
          Luke&apos;s Lens
        </Link>
        <nav className="flex items-center gap-1">
          {nav.map(({ href, label }) => (
            <Button
              key={href}
              variant="ghost"
              size="sm"
              asChild
              className="font-semibold text-foreground hover:bg-accent/15 hover:text-accent"
            >
              <Link href={href}>{label}</Link>
            </Button>
          ))}
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
