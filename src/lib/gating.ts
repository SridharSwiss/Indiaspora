// Member gating for detail pages: signed-out visitors see the opening section (hero + intro),
// the rest needs login. Index/listing pages and safety pages stay fully open.
const SECTIONS = ["living", "business", "community", "food", "culture", "travel", "cities"];
const ALWAYS_OPEN = ["/living/emergencies-helplines", "/community/spiritual", "/community/spiritual/prayers-pujas-guide", "/community/market", "/community/market/submit", "/community/hub", "/events/submit"];

export function isGatedPath(path: string): boolean {
  const p = path.replace(/\/$/, "") || "/";
  if (ALWAYS_OPEN.includes(p)) return false;
  const parts = p.split("/").filter(Boolean);
  return parts.length >= 2 && SECTIONS.includes(parts[0]);
}
