import { defineRouting } from "next-intl/routing";

/** Minimal routing config for middleware (Edge-safe). */
export const routing = defineRouting({
  locales: ["en", "zh"],
  defaultLocale: "en",
  localePrefix: "always",
});
