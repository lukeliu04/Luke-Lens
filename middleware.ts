import createMiddleware from "next-intl/middleware";
import { routing } from "./lib/i18n/routing-config";

export default createMiddleware(routing);

export const config = {
  // Run middleware on all pathnames except static assets and API routes
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
