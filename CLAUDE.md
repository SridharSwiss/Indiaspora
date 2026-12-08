# Indiaspora — Claude Instructions

## Daily Routine

When the user says **"execute daily routine"**, run these steps IN ORDER.
After completing all steps, commit and push to `main`. Report every addition with evidence.

---

### Step 1 — Events: research + review

**1a. Research new events**
Use WebSearch/WebFetch to search each known entity's website for upcoming events.
Search all of: IAGZ (iagz.ch), TASC (tasc.ch), TeluguSwiss (teluguswiss.ch),
SwissPuja (swisspuja.org), IAG Geneva (indianassociationgeneva.com), SICC (sicc.ch),
Embassy of India Berne (indembassybern.gov.in), ISKCON Zurich, InBa Basel,
Keliswiss (keliswiss.org), SMA Basel (smabasel.ch), STNRI (swisstelugunri.com).
Also run a general search: "Indian community events Switzerland 2026".

Evidence rule: only add an event if the date, title, and organiser can be confirmed
from the organisation's own website. No guessing. If a URL is not on the official site, skip it.

Add verified events to `UPCOMING_EVENTS` in `src/lib/data.ts`.

**1b. Review submitted events**
Run: `node scripts/review-events.mjs` (requires Supabase keys in `.env.local`).

---

### Step 2 — Page-by-page deep content research

Process **one section/page at a time**. For each page:
1. Read the current file to understand what is already there.
2. Search the web for real, current, verifiable content to fill gaps or correct stale data.
3. Only write content that has a confirmed source URL. Record the source.
4. Edit the file, commit with a message naming what was added and the evidence source.
5. Report to the user: page name, what was added/changed, source URL.

Process pages in this order (one per routine run, cycling through all over time):

| # | Page file | Research focus |
|---|---|---|
| 1 | `src/app/(pages)/food/restaurants/page.tsx` | Indian restaurants in CH — verify name, city, Google Maps link, cuisine type |
| 2 | `src/app/(pages)/food/grocery/page.tsx` | Indian grocery stores — verify name, city, website or Maps link |
| 3 | `src/app/(pages)/food/catering/page.tsx` | Indian catering services — verify name, city, website |
| 4 | `src/app/(pages)/community/associations/page.tsx` | Community orgs — verify website, founding year, member count |
| 5 | `src/app/(pages)/community/spiritual/page.tsx` | Temples, mandirs, spiritual centres — verify address, website |
| 6 | `src/app/(pages)/community/students/page.tsx` | Student associations at Swiss universities — verify uni, website |
| 7 | `src/app/(pages)/community/women/page.tsx` | Women's orgs — verify website, description accuracy |
| 8 | `src/app/(pages)/business/networking/page.tsx` | Business networking groups — verify website, active status |
| 9 | `src/app/(pages)/business/startups/page.tsx` | Indian-founded startups in CH — verify company, founder, website |
| 10 | `src/app/(pages)/business/services/page.tsx` | Professional services — verify firm, speciality, website |
| 11 | `src/app/(pages)/cities/zurich/page.tsx` | Zurich-specific Indian community content |
| 12 | `src/app/(pages)/cities/geneva/page.tsx` | Geneva-specific Indian community content |
| 13 | `src/app/(pages)/cities/basel/page.tsx` | Basel-specific Indian community content |
| 14 | `src/app/(pages)/cities/bern/page.tsx` | Bern-specific Indian community content |
| 15 | `src/app/(pages)/cities/lausanne/page.tsx` | Lausanne-specific Indian community content |
| 16 | `src/app/(pages)/living/healthcare/page.tsx` | Indian-speaking doctors, clinics — verify name, city, specialty |
| 17 | `src/app/(pages)/living/education/page.tsx` | Schools, tutors, Indian curriculum resources in CH |
| 18 | `src/app/(pages)/living/legal/page.tsx` | Immigration lawyers, legal aid — verify firm, website |
| 19 | `src/app/(pages)/living/housing/page.tsx` | Housing resources for Indian immigrants |
| 20 | `src/app/(pages)/living/banking/page.tsx` | Banking and remittance options — verify current rates/services |
| 21 | `src/app/(pages)/culture/festivals/page.tsx` | Festival dates and locations — verify with official sources |
| 22 | `src/app/(pages)/culture/arts/page.tsx` | Indian arts groups, schools, performances in CH |
| 23 | `src/app/(pages)/culture/cinema/page.tsx` | Indian cinema screenings and venues in CH |
| 24 | `src/app/(pages)/news/page.tsx` | Recent Swiss-India bilateral news — verify with news sources |

**Track which page was last processed** by noting it in the commit message:
`Daily research: enriched [page name] — sources: [url1, url2]`

---

### Step 3 — Evidence report

After each routine run, output a report to the user in this format:

```
## Daily Research Report — [date]

### Events added
- [Title] · [Date] · [Organiser] · Source: [url]

### Page enriched: [page name]
- [What was added/changed]
- Source: [verified URL]
- [Any items removed due to stale/unverifiable data]

### Skipped / no new evidence found
- [page or item] — reason
```

---

## Permanent Constraints

- **Never reference swissdesi.ch** in any context
- **Verify URLs** — only official organisation websites or Google Maps links. No fabricated links,
  no Google Search URLs, no personal social media account links (no individual Instagram/Facebook profiles)
- **Evidence-only rule** — never add content that cannot be confirmed by a real, reachable URL.
  If a search returns no evidence, write "no verified data found" in the report and skip.
- **No API-driven automation** for event review — manual CLI script run daily by the user
- **No independent pages** — all content must be merged into the existing indiaspora codebase
- **Git**: push to `main` branch (Hostinger auto-deploys from `main`)
- **Git attribution** — end every commit message with:
  ```
  Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01ERxFYYiHssGnLyHWD4ZFxU
  ```

---

## Known Community Entities (for event research)

| Organisation | Website |
|---|---|
| IAGZ (Indian Association Greater Zurich) | iagz.ch |
| TASC (Tamil Association of Switzerland) | tasc.ch |
| TeluguSwiss Association | teluguswiss.ch |
| SwissPuja (Durga Puja) | swisspuja.org |
| Indian Association Geneva | indianassociationgeneva.com |
| SICC (Swiss Indian Chamber of Commerce) | sicc.ch |
| Embassy of India, Berne | indembassybern.gov.in |
| ISKCON Zurich | — |
| InBa India Basel Festival | — |
| ISSC (Indian Sports Social Club) | — |
| Keliswiss | keliswiss.org |
| SMA Basel | smabasel.ch |
| YUVA EPFL | — |
| STNRI (Swiss Telugu NRI Forum) | swisstelugunri.com |

---

## Multilingual (14 languages) — applies to EVERY change

The site is published in English (default, authoritative) plus Swiss languages (de, fr, it, rm) and Indian languages (hi, ta, te, ml, bn, gu, mr, kn, pa). URLs: `/<locale>/<path>` (English has no prefix). Config: `src/lib/i18n/config.ts`.

Rules for any change that adds or edits user-visible text:
1. **Wrap every visible string in `tr()`** — keys are the English text itself.
   - Server components: `const tr = await getTr();` (`@/lib/i18n/server`)
   - Client components: `const { tr, href } = useTr();` (`@/lib/i18n/client`)
   - Translate whole sentences; use variables: `tr("{n} events", { n })`. Don't wrap URLs, emails, phone numbers, addresses or proper names.
   - Internal links: `href("/events")` / `tr.href("/events")` so visitors stay in their language.
   - Metadata: `generateMetadata()` with `tr()` for title/description.
2. **Before every production push**: `npx next build && npm run i18n:extract && npm run i18n:check`. Then translate every missing phrase into all 13 locale files (`src/lib/i18n/messages/<locale>.json`, `{ "English": "translation" }`) and re-run `npm run i18n:check` until every locale is 100%.
3. Translations must keep names, numbers, CHF amounts, dates, URLs and legal terms (e.g. "B permit", "AHV") accurate; for Indian scripts use natural, simple language. Legal/official guides show a note that English is authoritative.
4. New pages are automatically available in all languages (sitemap adds hreflang alternates); no per-language page copies.
5. **Official terminology**: follow `scripts/i18n/glossary_swiss.json` (TERMDAT/admin.ch, for de/fr/it/rm) and `scripts/i18n/glossary_indian.json` (pmindia.gov.in, for Indian languages). Swiss concepts keep their Swiss meaning: Pensionskasse = "pension fund (Pensionskasse)" (never provident fund), Quellensteuer = native "tax at source" + (Quellensteuer) (never TDS), canton never = Indian state. City names stay in Latin script. Figures stay exactly as in English. German/French search phrases (Indischer Laden, Épicerie indienne…) stay untranslated.
6. **Whole sentences only**: never split a sentence into several `tr()` fragments around links or variables. Use one key with `{placeholders}` and `rich(tr("… <link>text</link> …"), { link: (c) => <Link …>{c}</Link> })` from `@/lib/i18n/rich`. Keep visible values (numbers, names) inside paired tags, not hidden self-closing tags.
