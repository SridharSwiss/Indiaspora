/**
 * Guard against bad venue text from pasted invitations: a link, the title repeated,
 * an email request or a long sentence is not a location. Falls back to "Switzerland".
 */
export function cleanEventLocation(location: string | null | undefined, title?: string | null): string {
  const loc = (location ?? "").replace(/^[\s🔗📍]+/u, "").trim();
  if (!loc) return "Switzerland";
  const t = (title ?? "").trim().toLowerCase();
  if (t && loc.toLowerCase() === t) return "Switzerland";
  if (/https?:\/\/|www\.|@|^(send|to the|click|register|book|looking|join|founding)\b/i.test(loc)) return "Switzerland";
  if (loc.length > 90 || /[.!?]$/.test(loc) && loc.split(/\s+/).length > 8) return "Switzerland";
  return loc;
}
