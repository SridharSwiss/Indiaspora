# indiaspora.ch content & IA plan (2026-12-05)
Rules carried into every task: evidence-only (official URL per fact, record source), no swissdesi.ch, no personal social links, all strings via tr() whole-sentence keys (14 langs), English authoritative.

## 1. Inventory (lines of page.tsx ~ depth)
Gating: GATED_ROOTS /community /living /food /business /culture /events /cities /resources -> all SUB-pages gated for logged-out users (rewrite to /gated-preview) except FULLY_PUBLIC: /food/grocery, /food/{zurich,geneva,basel,bern,lausanne}, /living/indian-passport-renewal-switzerland, /cities/zurich. **Biggest SEO/LLM blocker: ~45 guide pages invisible to Google/LLMs.**
- Living (16 in nav + insurance, family, welcome, education/zurich): permits 264, krankenkasse 279, taxes 256, pension 470, housing 528, banking 260, insurance 261, family 245, first-30-days 248, welcome 246, driving-license 220, transport 222, recycling 227, language 234, legal 203, parents-visiting 202, healthcare 155 (thin), education 319, education/zurich 670, passport-renewal 156 (public).
- Food: restaurants 720, grocery 101 (public, thin), supermarket 276, catering 163, cooking 181, [city] dynamic (public), de/indischer-laden, fr/epicerie-indienne.
- Community: hub, associations 289, spiritual 147 (thin), women 172, students 211.
- Business: hub 197, jobs 179, networking 156, startups 142, services 115 (thin).
- Culture: hub, festivals 252, arts 192, fashion 158, cinema 142.
- Cities: hub 121, zurich 366 (public), geneva 429, basel 766, bern 514, lausanne 1047.
- Other: events 349 (+submit), news 202, travel 194, advice 97, resources 135, advertise, contact, credits, join/login, privacy/terms, home.
- Infra present: Navbar mega-menu from NAV_ITEMS (Community, Living, Food, Business, Culture, Cities, Travel, Events, News, Contact), SearchOverlay, PageHeader emits BreadcrumbList, FaqSection emits FAQPage (used on ~8 pages), llms.txt, sitemap.ts, /api/md and /api/mcp. Missing: last-updated dates (only 3 pages), llms-full.txt, HowTo/Event/ItemList schema mostly absent, no related-content block.

## 0. Pre-requisite decision (highest impact, centralized)
Make all evergreen guide pages public (move /living/*, /culture/festivals, /community/spiritual, /community/associations, /cities/*, /food/restaurants to FULLY_PUBLIC or invert to a GATED list containing only member features: directory contact details, hub, submit). Without this, items 2-5 yield little.

## 2. New pages (ranked)
1. /living/oci-nri-india-matters — "OCI, NRE/NRO, ITR and India-side tasks for Indians in Switzerland". H2: OCI card (apply via VFS Bern, re-issue rules), NRI status & residential test, NRE vs NRO vs FCNR table, ITR filing as NRI + DTAA relief (Form 67/TRC), PAN-Aadhaar, property sale/rent & TDS, voting as overseas elector (Form 6A), power of attorney attestation. KW: OCI card Switzerland, NRE account Switzerland, NRI ITR Switzerland. Sources: indembassybern.gov.in, incometax.gov.in, rbi.org.in, eci.gov.in.
2. /living/consular-services — "Embassy of India Bern & Consulate Geneva: services". H2: jurisdiction by canton, VFS centres, passport/OCI/PCC/attestation/birth registration, fees table, emergency contact, MADAD. KW: Indian embassy Bern appointment, PCC Switzerland. (Links passport page.)
3. /living/swiss-citizenship — H2: 10-year rule & C permit, cantonal/communal residence, language levels (B1 oral/A2 written), process & fees by canton (Zurich, Geneva, Vaud, Basel, Bern), dual nationality and Indian citizenship loss / OCI conversion & passport surrender certificate. KW: Swiss citizenship for Indians, surrender Indian passport Switzerland. Sources: sem.admin.ch, ch.ch, indembassybern.
4. /living/emergencies-helplines — H2: 112/117/118/144/145/1414, Dargebotene Hand 143, 147 for youth, medical on-call by city, embassy emergency line, lost passport steps, domestic violence help (bif, LAVI). Public, short, high trust. HowTo + key facts.
5. /living/marriage-spouse — H2: marrying in CH (Zivilstandsamt docs, apostille/attestation of Indian docs), registering Indian marriage, family reunification permits for spouse (B/L), Swiss spouse visa to India (e-Visa vs regular, OCI eligibility after 2 yrs). KW: marriage registration Switzerland Indian, Indian visa Swiss spouse.
6. /living/childbirth-baby — H2: maternity cover (Krankenkasse), 14-week leave, birth registration CH + Indian embassy birth registration, baby's Indian passport/OCI, child allowance, Kita. Links family.
7. /living/death-repatriation — H2: steps after a death, cremation options, repatriation of mortal remains (embassy NOC), estate basics, cemeteries/crematoria. Low volume, very high value; few competitors.
8. /culture/festival-calendar-2027 (or /events/calendar) — dated table of Diwali, Holi, Navratri, Pongal, Onam, Eid, Durga Puja, Ganesh Chaturthi, Vaisakhi, Christmas, with Swiss celebrations linked to organiser pages; Event schema. KW: Diwali Zurich 2027, Holi Switzerland.
9. /community/kids-indian-languages — Hindi/Tamil/Telugu/Malayalam/Bengali/Gujarati/Marathi/Kannada/Punjabi classes, Bal Vihar, by city; ItemList. Also dance (Bharatanatyam/Kathak) and music schools cross-linked to /culture/arts.
10. /community/sports-cricket — Cricket Switzerland clubs, leagues, badminton/kabaddi/yoga; ItemList.
11. /living/working-in-switzerland — work culture, contracts, 13th salary, notice periods, minimum wages (GE, NE...), unemployment (RAV), work permits quotas for non-EU, salary benchmarks via official calculator (Salarium). Links business/jobs.
12. /living/moving-to-switzerland — pre-arrival hub: visa D, shipping household goods (customs form 18.44 duty-free removal), pets, documents to apostille, cost-of-living. KW: moving from India to Switzerland.
13. /living/money-transfer-india — remittance comparison method (fees, FX margin, limits), LRS not relevant / NRE repatriation, Swiss banks vs Wise etc. (only official pages), tax on interest. Could be section of banking but gets own URL for volume.
14. /travel/india-trips — flights CH->India (direct Swiss ZRH-BOM/DEL, Air India; verify on airline sites), e-Visa for Swiss nationals, OCI travel, customs allowances returning to CH, travel insurance for parents.
15. /living/seniors-mental-health — parents long-stay options, Swiss mental health access (Krankenkasse coverage of psychotherapy since 2022), community support, volunteering (benevol.ch). Could split later.
(Also candidates: /living/mobile-internet, /living/swiss-etiquette — fold into welcome/first-30-days as sections.)

## 3. Enrichment briefs (ranked by impact)
Template for every guide: Key facts box (5-8 facts, each dated + source), TL;DR, steps (HowTo), comparison table, checklist, FAQ (6-10, FaqSection), "Sources & last checked" list, Related guides (3-6 links).
1. permits: table L/B/C/G/Ci with duration, renewal, holder rights; non-EU quota explained; B->C timeline for Indians (10 yrs, 5 with integration? — verify per SEM); family reunification; FAQ: job loss on B permit, travel during renewal. Links citizenship, marriage, working.
2. krankenkasse: premium regions/2027 average premium (BAG release, dated), franchise decision table, Telmed/HMO models, subsidies by canton table with official links, parents' insurance (not KVG) -> parents-visiting. FAQ schema already; add HowTo "switch by 30 Nov".
3. taxes: quellensteuer thresholds (CHF 120k TOU), DTAA articles summary, Indian income reporting in CH, wealth tax on India property, 3a deduction 2027 amounts; links oci-nri page.
4. pension: AHV refund impossibility for India (no social security agreement — verify), withdrawing pillar 2 on leaving, 3a. Key facts table.
5. housing: application dossier checklist, Betreibungsauszug, deposit max 3 months, cities rent table (BFS official), Indian-friendly area tips only if sourced.
6. healthcare (thin): find doctors (cantonal doctor directories, doctorfmh.ch), emergency, pharmacies, maternity; Indian-language doctors only verified.
7. food/grocery (public, thin): per-city tables, online delivery shops, opening hours, ItemList/LocalBusiness schema; consistent NAP.
8. community/spiritual (thin): per-temple address, deity, festival schedule link, Maps; ItemList + PlaceOfWorship.
9. culture/festivals: link to calendar page, Event schema per event, add Swiss dates.
10. banking: account opening checklist for B/L permits, bank comparison table (fees from official tariff pages), remittance -> new page.
11. family + education: school-system diagram (Kindergarten->Gymnasium), international schools table w/ fees links, IB/CBSE options, holidays by canton.
12. cities (5): standard skeleton: overview stats (BFS / cantonal statistics on Indian nationals), temples, grocery, restaurants, associations, schools, events, Gemeinde registration link, FAQ.
13. business/services (thin), jobs (permit realities for non-EU), startups.
14. first-30-days / welcome: add mobile/internet, Serafe, etiquette (quiet hours, Sunday rules), recycling link.
15. parents-visiting: Schengen C visa via TLScontact/VFS (verify current provider), invitation letter, travel insurance min EUR 30k, long stays; senior activities.

## 4. Navigation / IA
Top menu (8): Start Here | Moving & Settling | Money & Legal | Family & Education | Community & Faith | Food | Culture & Events | Cities | (Work & Business inside "More"? prefer 8 + Search icon + Join)
- Start Here: Welcome, Moving to CH, First 30 days, Emergencies, Consular services.
- Moving & Settling: Permits, Housing, Transport, Driving licence, Language, Recycling, Mobile/internet, Etiquette, Citizenship.
- Money & Legal: Banking, Money transfer, Taxes, Pension, Krankenkasse, Insurance, Legal, OCI/NRI India matters.
- Family & Education: Family, Childbirth, Education (+Zurich), Kids' Indian languages, Parents visiting, Seniors & wellbeing, Marriage & spouse, Death & repatriation.
- Community & Faith: Associations, Temples, Women, Students, Sports & cricket, Volunteering, Hub.
- Food: Restaurants, Grocery (by city), Supermarket decoder, Catering, Cooking.
- Culture & Events: Events, Festival calendar, Music & dance, Cinema, Fashion, News, Travel (Explore CH, India trips).
- Work & Business: Working in CH, Jobs, Networking, Startups, Services, Advertise.
- Cities: 5 cities + "all cities".
Hub pages: /living becomes "Guides" hub grouped by the categories above (cards with one-line answer each). Breadcrumbs: already via PageHeader — ensure every page passes trail incl. category. Related-content: new component RelatedGuides fed by a central RELATED map in data.ts. Search: SearchOverlay exists — index all new pages + FAQ questions.
Footer: full sitemap by category (internal linking for crawlers).

## 5. AI / crawler visibility
- Ungate guides (section 0). Make /api/md markdown versions linked via <link rel=alternate type=text/markdown>.
- Per page: FAQPage (FaqSection), BreadcrumbList (PageHeader), HowTo for step guides (permits renewal, krankenkasse switch, passport renewal, driving licence, citizenship, birth registration), ItemList+LocalBusiness/Restaurant/GroceryStore/PlaceOfWorship for listings, Event for events/calendar, Article with dateModified + author org for guides, Organization+WebSite (SearchAction) on home.
- KeyFacts component: bullet facts "As of <date>: X (source link)". LLMs quote these.
- Visible "Last checked: <date>" + sources list on every guide; dateModified in schema; sitemap lastmod from same constant (central PAGE_META map in data.ts).
- llms.txt: add all new pages by category; generate llms-full.txt (concatenated markdown of public guides) via route or build script.
- Entity consistency: single canonical name per org/temple (one data record, reused), official URL, same spelling across pages; "Indiaspora" Organization with sameAs (only official accounts).
- robots.txt: allow GPTBot, PerplexityBot, Google-Extended, ClaudeBot explicitly.

## 6. Media
Hero images needed (new webp in public/images, credit on /credits): living hub, permits, krankenkasse, taxes, pension, housing, banking, family, education, healthcare, spiritual, festivals/calendar, basel, bern, lausanne, consular, citizenship, emergencies, kids-languages, cricket. Source: Unsplash/Pexels/Wikimedia (license noted) or AI-generated (labelled "AI-generated illustration"); no real-person likenesses for AI.
Videos (ffmpeg slideshow + TTS + burned/VTT captions, 60-90s, 1080x1920 and 16:9, placed under hero via existing IntroVideoPopup-like player; VideoObject schema; transcript on page):
1. "Your first 30 days in Switzerland" (first-30-days): register at Gemeinde in 14 days, Krankenkasse in 3 months, bank, SIM, AHV number, Halbtax; closing CTA checklist.
2. "Krankenkasse in 90 seconds" (krankenkasse): compulsory, franchise 300-2500, models, switch deadline 30 Nov, subsidies.
3. "L, B, C permits explained" (permits): what each means, renewal, path to C and citizenship.
4. "Renew your Indian passport in Switzerland" (passport page, public): Passport Seva form, VFS Bern appointment, docs, fees, timeline.
5. "Diwali to Holi: Indian festivals in Switzerland" (festival calendar): dates, where celebrated, associations.
Every number in scripts must come from the page's sourced key facts.

## 7. Workstreams (parallel, disjoint files)
Centralized (one owner, "Integrator", done first & last): src/lib/data.ts (NAV_ITEMS, RELATED map, PAGE_META last-checked dates), Navbar.tsx/Footer, src/lib/supabase/middleware.ts (ungating), src/app/sitemap.ts, public/llms.txt + llms-full route, robots.txt, SearchOverlay index, i18n message JSONs (run extraction/translation once after merges), /credits page, shared components (KeyFacts.tsx, RelatedGuides.tsx, LastChecked.tsx, HowToSchema helper) — built first so others import them.
- WS1 Money & Legal: living/{taxes,pension,banking,krankenkasse,insurance,legal}/page.tsx + new living/money-transfer-india, living/oci-nri-india-matters.
- WS2 Permits & Official: living/{permits,indian-passport-renewal-switzerland,driving-license}/ + new living/{consular-services,swiss-citizenship,emergencies-helplines,marriage-spouse,working-in-switzerland}.
- WS3 Family & Life stages: living/{family,education,education/zurich,parents-visiting,healthcare,first-30-days,welcome,housing,transport,recycling,language}/ + new living/{childbirth-baby,death-repatriation,moving-to-switzerland,seniors-mental-health}.
- WS4 Community/Culture/Events: community/*, culture/*, events/page.tsx + new culture/festival-calendar, community/{kids-indian-languages,sports-cricket}; Event schema.
- WS5 Food & Cities: food/*, de/, fr/, cities/* (shared city skeleton component in components/city/ owned here); LocalBusiness/ItemList schema.
- WS6 Media: public/images/heroes/*, public/videos/*, scripts/video/* (ffmpeg pipeline), VTT transcripts; hands credits list + file paths to Integrator; pages wire hero via PageHeader prop (page owners add the prop).
Sequence: Integrator builds shared components + ungating -> WS1-6 in parallel (each adds tr() strings only in own pages, reports new routes/meta to Integrator) -> Integrator updates nav, sitemap, llms, search, translations, credits -> build & link check.
