# Adds the texts in added-texts.json to the devotional library (OUT) and to its index.
# Verses: Sanskrit / Telugu Wikisource (CC BY-SA 4.0), "fixed" marks texts in which clear typing errors were corrected.
# Introductions ("about") are Indiaspora's own words.
# Usage: python3 scripts/stotras/add-texts.py scripts/stotras/added-texts.json public/devotional
import json, os, sys

src, out = sys.argv[1], sys.argv[2]
docs = json.load(open(src, encoding="utf-8"))
path = os.path.join(out, "index.json")
index = json.load(open(path, encoding="utf-8"))
ids = {d["id"] for d in docs}
index["items"] = [i for i in index["items"] if i["id"] not in ids]
for d in docs:
    with open(os.path.join(out, d["id"] + ".json"), "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, separators=(",", ":"))
    index["items"].append({k: d[k] for k in ("id", "cat", "kind", "title", "titleDeva", "deity", "review", "n", "src")})
index["wikisource"]["count"] = sum(1 for i in index["items"] if i.get("src") == "ws")
with open(path, "w", encoding="utf-8") as f:
    json.dump(index, f, ensure_ascii=False, separators=(",", ":"))
print(f"{len(docs)} added texts, {len(index['items'])} in the library")
