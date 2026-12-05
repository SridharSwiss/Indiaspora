# Content enrichment brief (all writers)

Read CLAUDE.md first. Hard rules:
- **Evidence only.** Every fact (number, fee, date, deadline, address, opening hours, organisation detail) must be confirmed on an official or the organisation's own website in this session (WebFetch/WebSearch). Put the source URL in a code comment next to it and, for key facts, in the visible KeyFacts box. If you cannot verify, leave it out. Never reference swissdesi.ch. No personal social media links. No invented reviews, quotes or stats.
- **Tone:** clear, warm, practical; written for Indians in Switzerland (newcomers and long-term residents). Short paragraphs, plain English, no hype. Explain Swiss terms once (e.g. "Gemeinde (commune)").
- **i18n:** every visible string in `tr()` (server: `const tr = await getTr()`, client: `useTr()`), keys are whole English sentences, use `{placeholders}`; links inside sentences via `rich(tr("… <link>text</link> …"), { link: (c) => <Link href={tr.href("/x")}>{c}</Link> })` from `@/lib/i18n/rich`. Internal links with `tr.href()`/`href()`. Don't wrap URLs, emails, phone numbers, proper names. No split sentence fragments.
- **Guide template** (adapt per page; keep existing good content, restructure where needed):
  1. PageHeader (existing) → short intro answering the main question in 2–3 sentences (this is what AI assistants quote).
  2. `<KeyFacts checked="YYYY-MM-DD" facts={[{ text, source }]} />` from `@/components/guide/KeyFacts` — 4–8 dated, sourced facts.
  3. Numbered steps (and `<HowToSchema name steps />` from `@/components/guide/HowToSchema` when it is a process).
  4. Comparison tables (plain `<table>` with `<thead>`; responsive styling is automatic).
  5. Checklist / documents list.
  6. City or canton differences where relevant (Zurich, Geneva, Basel, Bern, Vaud/Lausanne at least).
  7. `FaqSection` (existing component, `@/components/ui/FaqSection`) with 6–10 real questions people ask; answers 1–3 sentences, factual.
  8. `<RelatedGuides paths={[...]} />` from `@/components/guide/RelatedGuides` (paths must exist in `src/lib/guides.ts`).
  9. Sources list at the end (official links).
- **New pages:** create under `src/app/(pages)/...` with `generateMetadata()` (title ≤ 49 chars before " | Indiaspora", description 130–155 chars, `alternates: await seoAlternates("/path")`, both via tr()), PageHeader with a heroImage from `/images/heroes/` (pick the closest existing one; the media team may replace it), and the template above.
- **Do NOT edit** shared files: `src/lib/data.ts`, `src/lib/guides.ts`, `src/components/layout/*`, `src/app/sitemap.ts`, middleware, `public/llms.txt`, robots, translation JSON files, `src/app/layout.tsx`. Instead, at the end report: new page paths + title + one-line blurb + category (one of: Moving & Settling, Money & Legal, Family & Education, Community & Faith, Food, Culture & Events, Work & Business, Cities), and suggested related links.
- Verify: `npx tsc --noEmit -p .` clean, and `npx next build --webpack` passes (if another writer's file breaks the build, report it, don't edit theirs). Don't commit or push.
- Report: per page — what was added (sections), sources used, anything removed as stale/unverifiable.
