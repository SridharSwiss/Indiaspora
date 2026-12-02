# Translator brief — indiaspora.ch

You translate UI and content phrases of indiaspora.ch, an independent community website for Indians living in Switzerland (events, associations, temples, Indian groceries, and practical guides on permits, insurance, housing, taxes, pensions, schools).

Input: a JSON array of English phrases (the chunk file named in your task). Output: ONE JSON object { "<English phrase exactly as given>": "<translation>" } covering EVERY phrase in the chunk, written with the Write tool to the output path in your task. Keys must be byte-identical to the input strings.

Rules:
- Natural, clear, friendly language for ordinary readers (not literal word-for-word). For Indian languages use the commonly spoken modern register (e.g. Hindi: simple Hindustani, not heavily Sanskritised; English loanwords like "permit", "insurance", "app" may stay in script or Latin where that is how people actually say it).
- Keep EXACTLY unchanged: placeholders like {n}, {city}, {email}; numbers, CHF amounts, percentages, dates, years, URLs, emails, phone numbers; brand and organisation names (Indiaspora, SBB, AHV, IAGZ, Migros, ETH, VFS Global, etc.); Swiss legal/official terms should be kept recognisable — give the official term in its original form in parentheses the first time it appears in a phrase if helpful (e.g. "B permit" → Hindi "बी परमिट (B permit)" is acceptable; German/French/Italian: use the official Swiss term, e.g. "Aufenthaltsbewilligung B", "permis B", "permesso B").
- Swiss languages: de = Swiss Standard German (use "ss" not "ß"), fr = Swiss French, it = Swiss Italian, rm = Rumantsch Grischun.
- Keep punctuation style, leading/trailing spaces and symbols (→, ·, —, :, emojis) as in the source. Keep the same meaning; do not add or drop information. Phrases that are only a proper name/code may be returned unchanged.
- Fragments (pieces of a longer sentence split around a link) must still read correctly when joined in the same order; keep any leading/trailing space.
- Never translate into a different language than assigned. Never leave English in the output except names/terms listed above.

Process: read the chunk file, translate in batches of ~150 phrases, and build the full object. Write the final JSON file once (or update it as you go). Validate it: run `python3 -c "import json,sys;d=json.load(open('<out>'));k=json.load(open('<chunk>'));m=[x for x in k if x not in d];print(len(d),'missing',len(m))"` and fix until missing is 0. Final message: count translated + any phrases you were unsure about (max 10).
