# Curated Intelligence — Bilingual News & Research Dashboard

A high-signal, low-noise curation dashboard for **AI Daily** and **Developmental Science Daily**, with full English and Simplified Chinese (中文) support.

## Features

- **Bilingual**: Full UI and content in English and 中文; language switcher in header.
- **Two sections**: AI Daily (news + research) and Developmental Science Daily (autism, neuroscience, child development, child psychology).
- **Quality scoring**: Transparent scoring (credibility, evidence, impact, recency, rigor) and badges (Must Read, High Signal, Research Breakthrough, etc.).
- **Favorites**: Bookmark articles and papers; view and filter on the Favorites page (persisted in `localStorage` for MVP).
- **Filtering & search**: By type (News / Research), sort (newest, quality, impact), topic chips (Dev Science), and search.
- **Responsive**: Mobile- and desktop-friendly; warm, editorial visual style.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix-based components)
- **next-intl** for i18n (locale routing, messages)
- **Zustand** for client state (favorites)
- **date-fns** for dates

## Project Structure

```
app/
  [locale]/           # All pages under locale (en | zh)
    layout.tsx        # Header, nav, Favorites hydration
    page.tsx          # Home: intro, section cards, today’s highlights
    ai-daily/         # AI Daily list + tabs/filters
    developmental-science/  # Dev Science list + topic chips
    favorites/        # Saved items + filters
    item/[id]/        # Item detail
components/
  ui/                 # shadcn: Button, Card, Badge, Input, Tabs, Select, Skeleton
  layout/             # Header, LanguageSwitcher, SectionCard
  content/            # ItemCard, ItemDetail, FilterBar, TopicChips, EmptyState
  favorites/          # FavoriteButton
  providers/          # FavoritesHydration
lib/
  types/              # content.ts, source.ts, scoring.ts
  data/
    sources/         # ai-news, ai-research, dev-science-news, dev-science-research
    pipeline.ts      # normalize → classify → score (conceptual pipeline)
    mock-items.ts    # 24 seed items (12 AI, 12 Dev Science)
  utils/              # scoring.ts (quality_score, badges), cn.ts
  favorites/          # store.ts (Zustand), persistence.ts (localStorage)
  i18n/               # request.ts, routing.ts (next-intl)
  navigation.ts       # Locale-aware Link, useRouter, usePathname
messages/
  en.json, zh.json    # All UI strings and badge labels
middleware.ts        # next-intl locale detection and redirect
```

## Data Model

- **ContentItem**: id, title_en/zh, summary_en/zh, why_it_matters_en/zh, category_main (ai | developmental_science), category_sub (for Dev Science), content_type (news | research), source fields, publish_date, scores (credibility, rigor, evidence, impact, recency, quality_score), badges, tags, original_url.
- **Source**: id, name_en/zh, base_url, source_type, trust_tier (primary | secondary), category, language_availability, venue_type (for research).
- **Scoring**: `quality_score` is a weighted combination of raw scores; badges are assigned by rules (e.g. quality ≥ 90 + impact ≥ 85 → Must Read).

## How to Run

1. **Install**: `npm install`
2. **Dev**: `npm run dev` → open [http://localhost:3000](http://localhost:3000) (redirects to `/en` or locale).
3. **Build**: `npm run build`
4. **Start**: `npm start`

Optional: add `.env.local` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` when you add Supabase for persisted favorites and auth.

## Pipeline (Conceptual)

The app is built so real ingestion can plug in later:

1. Ingest raw items (RSS, APIs, manual).
2. Normalize metadata (publish_date, source_id, etc.).
3. Deduplicate (e.g. by URL or fingerprint).
4. Classify: AI vs Developmental Science; News vs Research.
5. Score: credibility, evidence, impact, recency, rigor (research).
6. Compute quality_score and assign badges.
7. Select top items per section.
8. (Future) Summarization / translation for bilingual fields.
9. Render in UI; allow favorite/save.

## Real-time data

The app **ingests live content** from the suggested sources and updates daily:

- **RSS feeds**: Configured in `lib/data/feeds.ts` (OpenAI, Google DeepMind, Anthropic, Meta AI, Google Research, MIT Technology Review). Add or change `feed_url` there.
- **arXiv API**: AI research papers from `cs.AI` (handled in `lib/data/ingest.ts`).
- **Caching**: Content is cached for **24 hours** (`lib/data/items.ts`). After that, the next request runs the pipeline again.
- **Fallback**: If ingestion fails (e.g. feed down), the app falls back to mock data in `lib/data/mock-items.ts`.

To add more sources, add entries to `FEED_SOURCES` in `lib/data/feeds.ts` with a valid `feed_url`, or extend the arXiv/API logic in `ingest.ts`.

## Next Steps for Real Data

- **Ingestion**: Scheduled jobs (e.g. Vercel Cron) to fetch RSS/APIs, normalize to `ContentItem` shape, run pipeline, store in DB (e.g. Supabase `content_items`).
- **Deduplication**: Normalize URLs/titles; hash/fingerprint; merge or drop duplicates before scoring.
- **Summarization / translation**: Post-selection step to generate or translate summary_zh, why_it_matters_zh (e.g. LLM or translation API).
- **Auth**: Supabase Auth; tie favorites to `user_id`; optional email digest.
- **Admin**: Simple UI or scripts to add sources, adjust weights, or manually curate items.
- **Analytics**: Track opens/favorites to refine ranking over time.

## License

Private / project-specific.
