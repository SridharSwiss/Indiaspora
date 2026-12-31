import type { FeedItem } from "./feeds";
import type { Festival } from "./festivals";

export const SITE = "https://www.indiaspora.ch";
export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const paras = (t: string) => t.split(/\n{2,}/).map(p => `<p style="font-size:15px;color:#3F3832;line-height:1.7;margin:0 0 16px">${esc(p).replace(/\n/g, "<br>")}</p>`).join("");

// {{UNSUB}} is replaced per recipient at send time.
function shell(opts: { colors: [string, string]; emoji: string; title: string; sub: string; body: string; cta?: { label: string; href: string }; share?: string; image?: { src: string; alt: string }; preheader?: string }) {
  const [c1, c2] = opts.colors;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#EFE9DF;font-family:system-ui,-apple-system,'Segoe UI',sans-serif">
${opts.preheader ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;font-size:1px;line-height:1px">${esc(opts.preheader)}${"&#847;&zwnj;&nbsp;".repeat(40)}</div>` : ""}
<div style="max-width:600px;margin:32px auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.06)">
  <div style="background:linear-gradient(135deg,${c1},${c2});padding:36px;text-align:center">
    <div style="font-size:42px;line-height:1;margin-bottom:10px">${opts.emoji}</div>
    <div style="display:inline-block;padding:4px 12px;border-radius:999px;background:rgba(0,0,0,.22);color:#fff;font-size:11px;font-weight:700;letter-spacing:.08em;margin-bottom:12px">${esc(new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }).toUpperCase())}</div>
    <h1 style="margin:0;color:#fff;font-size:28px;line-height:1.15;font-weight:800;letter-spacing:-.02em">${esc(opts.title)}</h1>
    <p style="margin:8px 0 0;color:rgba(255,255,255,.88);font-size:13px">${esc(opts.sub)}</p>
  </div>
  ${opts.image ? `<img src="${opts.image.src}" alt="${esc(opts.image.alt)}" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0">` : ""}
  <div style="padding:32px 34px">${opts.body}
    ${opts.cta ? `<a href="${opts.cta.href}" style="display:block;text-align:center;background:linear-gradient(135deg,${c1},${c2});color:#fff;text-decoration:none;padding:14px 28px;border-radius:999px;font-weight:700;font-size:15px;margin-top:24px">${esc(opts.cta.label)}</a>` : ""}${opts.share ?? ""}
    <p style="font-size:14px;color:#3F3832;line-height:1.6;margin:28px 0 0">Warm regards,<br><strong style="color:#1A1410">Swiss Indiaspora Team</strong></p>
  </div>
  <div style="padding:22px 34px;border-top:1px solid #F2F0EB;text-align:center">
    <p style="font-size:12px;color:#A1A1AA;margin:0;line-height:1.7">© ${new Date().getFullYear()} Indiaspora · Switzerland<br>
    <a href="https://www.linkedin.com/company/swiss-indiaspora/?viewAsMember=true" style="color:#0A66C2;text-decoration:none;font-weight:700">in LinkedIn</a> · <a href="${SITE}/privacy" style="color:#F97316;text-decoration:none">Privacy</a> · <a href="{{UNSUB}}" style="color:#F97316;text-decoration:none">Unsubscribe</a></p>
  </div>
</div></body></html>`;
}

export function shareRow(text: string) {
  const u = encodeURIComponent(SITE), t = encodeURIComponent(text);
  const btn = (href: string, label: string, bg: string) =>
    `<a href="${href}" style="display:inline-block;margin:4px 3px;padding:9px 16px;border-radius:999px;background:${bg};color:#fff;font-size:12px;font-weight:700;text-decoration:none">${label}</a>`;
  return `<div style="margin-top:28px;padding:20px;border-radius:14px;background:#FBF3E8;text-align:center">
    <div style="font-size:14px;font-weight:700;color:#1A1410;margin-bottom:4px">Know someone who'd like this?</div>
    <div style="font-size:12px;color:#5C524A;margin-bottom:10px">Share Indiaspora with friends and family in Switzerland.</div>
    ${btn(`https://wa.me/?text=${t}%20${u}`, "WhatsApp", "#15803D")}${btn(`https://www.linkedin.com/sharing/share-offsite/?url=${u}`, "LinkedIn", "#0A66C2")}${btn(`https://twitter.com/intent/tweet?text=${t}&url=${u}`, "X", "#1A1410")}${btn(`mailto:?subject=${encodeURIComponent("Indiaspora")}&body=${t}%20${u}`, "Email", "#C2410C")}
    <div style="margin-top:10px"><a href="https://www.linkedin.com/company/swiss-indiaspora/?viewAsMember=true" style="font-size:12px;color:#C2410C;font-weight:700;text-decoration:none">Follow Swiss Indiaspora on LinkedIn</a></div>
  </div>`;
}

/**
 * Advertisement for a newsletter. {{EID}} becomes the id of the mailing when it is sent: the same for every recipient, so opens
 * and clicks are totals per mailing and never show who read or clicked.
 */
export function sponsorBlock(p: { slug: string; sponsor: string; headline: string; text: string; cta: string; image: string | null }) {
  const href = `${SITE}/go/${p.slug}?p=newsletter&amp;e={{EID}}`;
  const img = p.image ? `<img src="${esc(p.image.startsWith("/") ? SITE + p.image : p.image)}" alt="" width="530" style="display:block;width:100%;height:auto;border:0">` : "";
  return `<!--sponsor:${p.slug}--><div style="margin-top:28px;border:1px solid #E3D8C8;border-radius:14px;overflow:hidden">
    <div style="padding:9px 18px;background:#FBF3E8;font-size:12px;color:#5C524A"><strong style="color:#1A1410">Advertisement</strong> · Paid for by ${esc(p.sponsor)}</div>${img}
    <div style="padding:18px"><div style="font-size:18px;font-weight:800;color:#1A1410;line-height:1.35">${esc(p.headline)}</div>
    ${p.text ? `<p style="margin:8px 0 0;font-size:14px;color:#3F3832;line-height:1.6">${esc(p.text)}</p>` : ""}
    <a href="${href}" style="display:inline-block;margin-top:14px;padding:11px 22px;border-radius:999px;background:#2B1D12;color:#FFF6E6;font-size:14px;font-weight:700;text-decoration:none">${esc(p.cta || p.sponsor)}</a></div>
    <img src="${SITE}/api/sponsor/open?e={{EID}}" alt="" width="1" height="1" style="display:block;width:1px;height:1px;border:0"></div>`;
}
/** Puts the block before the greeting at the end of any Indiaspora email. */
export const withSponsor = (html: string, block: string) => html.replace(/(<p style="[^"]*">(?:Warm regards|With warm wishes),)/, `${block.replace(/\$/g, "$$$$")}\n    $1`);

const h2 = (t: string) => `<h2 style="margin:28px 0 12px;font-size:12px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:#1A1410">${esc(t)}</h2>`;
const link = (i: FeedItem) =>
  `<div style="padding:10px 0;border-top:1px solid #F2F0EB"><a href="${esc(i.url)}" style="color:#1A1410;font-weight:600;font-size:14px;text-decoration:none;line-height:1.45">${esc(i.title)}</a><div style="font-size:11px;color:#A1A1AA;margin-top:3px">${esc(i.source)}</div></div>`;

export type DigestEvent = { title: string; date: string; location: string; organiser?: string; url?: string; day?: string; mon?: string };

export function digestHtml(p: { intro: string; events: DigestEvent[]; diaspora: FeedItem[]; switzerland: FeedItem[]; newsrooms: FeedItem[]; changes: string }) {
  let body = paras(p.intro);
  if (p.events.length) {
    body += h2("Coming up in the community") + p.events.map(e => {
      const title = e.url ? `<a href="${esc(e.url)}" style="color:#1A1410;text-decoration:none">${esc(e.title)}</a>` : esc(e.title);
      return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:10px;border:1px solid #EAE4DA;border-radius:12px"><tr>
        <td width="64" align="center" valign="middle" style="padding:12px 0 12px 12px"><div style="background:#C2410C;border-radius:10px;padding:8px 0;width:52px"><div style="font-size:20px;font-weight:800;color:#fff;line-height:1">${esc(e.day ?? "")}</div><div style="font-size:10px;font-weight:700;color:#FED7AA;letter-spacing:.08em;margin-top:3px">${esc(e.mon ?? "")}</div></div></td>
        <td valign="middle" style="padding:12px 14px"><div style="font-weight:700;font-size:15px;color:#1A1410;line-height:1.35">${title}</div>
        <div style="font-size:12px;color:#5C524A;margin-top:4px;line-height:1.5">${esc(e.location)}${e.organiser ? ` · ${esc(e.organiser)}` : ""}</div></td></tr></table>`;
    }).join("");
  }
  if (p.changes.trim()) body += h2("New on Indiaspora") + paras(p.changes);
  if (p.diaspora.length) body += h2("Indian diaspora · Switzerland & Europe") + p.diaspora.map(link).join("");
  if (p.switzerland.length) body += h2("Life in Switzerland") + p.switzerland.map(link).join("");
  if (p.newsrooms.length) body += h2("Worth reading from the big newsrooms") + p.newsrooms.map(link).join("");
  body += `<div style="height:20px"></div>`;
  return shell({ colors: ["#F97316", "#DC2626"], emoji: "🪔", title: "Indiaspora Weekly", sub: "Your week in the Indian community in Switzerland", body, cta: { label: "Log in to the community", href: `${SITE}/login` }, share: shareRow("Indiaspora: the hub for Indians in Switzerland") });
}

export function loginNudgeHtml(p: { message: string }) {
  return shell({ colors: ["#4F46E5", "#7C3AED"], emoji: "👋", title: "Your community is waiting", sub: "Indiaspora · Switzerland's Indian Community Hub", body: paras(p.message), cta: { label: "Log in to Indiaspora ", href: `${SITE}/login` } });
}

export function festivalHtml(f: Festival, p: { message: string }) {
  const h = (label: string) => `<div style="font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${f.colors[0]};margin:26px 0 8px">${esc(label)}</div>`;
  const langs = f.greetings?.length ? `<p style="font-size:17px;font-style:italic;color:${f.colors[0]};margin:2px 0 18px;line-height:1.5">${[f.greeting, ...f.greetings].map(esc).join(" &nbsp;·&nbsp; ")}</p>` : "";
  const list = `<ul style="margin:0 0 6px;padding:0 0 0 20px;color:#3F3832;font-size:15px;line-height:1.7">${f.traditions.map(x => `<li style="margin:0 0 6px">${esc(x)}</li>`).join("")}</ul>`;
  const body = [
    paras(p.message),
    langs,
    h("What it means"),
    `<p style="font-size:15px;color:#3F3832;line-height:1.7;margin:0">${esc(f.meaning)}</p>`,
    h("How families celebrate"),
    list,
    h("Celebrating in Switzerland"),
    `<div style="background:#FBF3E8;border-radius:12px;padding:14px 16px;font-size:15px;color:#3F3832;line-height:1.7">${esc(f.swiss)}</div>`,
    `<p style="font-size:15px;color:#3F3832;line-height:1.7;margin:22px 0 0">Every family celebrates a little differently, and that variety is what makes our community special. However you celebrate, we are glad you are part of it.</p>`,
    `<p style="font-size:15px;color:#3F3832;line-height:1.7;margin:16px 0 0">With warm wishes from all of us at Indiaspora.</p>`,
  ].join("");
  return shell({ colors: f.colors, emoji: f.emoji, title: f.greeting, sub: f.fixed ? `${f.name} · ${f.fixed}` : f.name, preheader: f.preheader, image: f.image ? { src: f.image, alt: `${f.greeting} from Indiaspora` } : undefined, body, cta: { label: "Find celebrations near you", href: `${SITE}/events` }, share: shareRow(`${f.greeting}! Warm ${f.name} wishes from the Swiss Indian community.`) });
}

/** The year being welcomed: from October onwards it is the next one (Swiss time). */
export const newYear = () => {
  const [y, m] = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zurich", year: "numeric", month: "2-digit" }).format(new Date()).split("-").map(Number);
  return m >= 10 ? y + 1 : y;
};

/** New Year greeting in the brand's six colours. Table layout with solid fallback colours, so Outlook and Gmail show it too. */
export function newYearHtml(p: { note?: string }) {
  const year = newYear();
  const sans = "Arial,Helvetica,sans-serif", serif = "Georgia,'Times New Roman',serif", ink = "#1A1410";
  const bar = (cols: string[], h: number) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed"><tr>${cols.map(c => `<td height="${h}" bgcolor="${c}" style="height:${h}px;background:${c};font-size:0;line-height:0">&nbsp;</td>`).join("")}</tr></table>`;
  const rainbow = bar(["#F28C28", "#C2185B", "#0F7B75", "#4338A8", "#D4A03A", "#B83232"], 6);
  const text = (t: string) => `<p style="margin:0 0 16px;font-family:${sans};font-size:16px;line-height:1.65;color:${ink}">${t}</p>`;
  const h = (t: string, align: string) => `<h2 style="margin:28px 0 14px;font-family:${serif};font-size:20px;line-height:1.3;color:${ink};text-align:${align}">${t}</h2>`;
  // [wish, language code, border colour, text colour dark enough to read on white]
  const wishes = [
    ["Ein gutes neues Jahr", "de", "#F28C28", "#A65200"], ["Bonne année", "fr", "#C2185B", "#C2185B"], ["Buon anno", "it", "#0F7B75", "#0F7B75"],
    ["नव वर्ष की शुभकामनाएँ", "hi", "#4338A8", "#4338A8"], ["புத்தாண்டு வாழ்த்துகள்", "ta", "#B83232", "#B83232"], ["నూతన సంవత్సర శుభాకాంక్షలు", "te", "#D4A03A", "#80590A"],
  ].map(([w, lang, border, color]) => `<span lang="${lang}" style="display:inline-block;margin:0 3px 10px;padding:9px 16px;border:2px solid ${border};border-radius:999px;background:#FFFFFF;font-family:${sans};font-size:15px;line-height:1.35;font-weight:bold;color:${color}">${w}</span>`).join(" ");
  const cards = [
    ["📚", "Guides", "Practical guides for life in Switzerland, from permits and banking to housing and healthcare.", "#0F7B75", "#E5F3F2", "#0F7B75", "/living"],
    ["🎉", "Events", "Community events, festivals and celebrations across Swiss cities throughout the year.", "#C2185B", "#FBE8F1", "#C2185B", "/events"],
    ["🤝", "Business", "A growing directory of businesses and professionals serving the Indian community.", "#F28C28", "#FDEEDD", "#A65200", "/business"],
  ].map(([icon, title, desc, top, bg, color, path]) => `<td class="ny-card" width="32%" valign="top" bgcolor="${bg}" style="padding:18px 16px;background:${bg};border-top:4px solid ${top};border-radius:10px">
        <div style="font-size:28px;line-height:1.2">${icon}</div>
        <div style="margin:8px 0 4px;font-family:${serif};font-size:18px;font-weight:bold"><a href="${SITE}${path}" style="color:${color};text-decoration:none">${title}</a></div>
        <div style="font-family:${sans};font-size:14px;line-height:1.5;color:${ink}">${desc}</div></td>`).join(`<td class="ny-gap" width="2%" style="width:2%;font-size:0;line-height:0">&nbsp;</td>`);
  const note = p.note?.trim() ? p.note.trim().split(/\n{2,}/).map(x => text(esc(x).replace(/\n/g, "<br>"))).join("") : "";
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Happy New Year ${year}</title>
<style>@media (max-width:560px){.ny-pad{padding-left:22px!important;padding-right:22px!important}.ny-card{display:block!important;width:auto!important}.ny-gap{display:block!important;width:auto!important;height:10px!important}.ny-title{font-size:38px!important}.ny-year{font-size:68px!important}}</style></head>
<body style="margin:0;padding:0;background:#EFE9DF">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;font-size:1px;line-height:1px">Thank you for being part of our community. Warm wishes for ${year}.${"&#847;&zwnj;&nbsp;".repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#EFE9DF"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#FFF8EE" style="max-width:700px;background:#FFF8EE">
  <tr><td>${rainbow}</td></tr>
  <tr><td class="ny-pad" bgcolor="#1A1410" style="padding:22px 40px;background:#1A1410"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
    <td style="padding-right:14px"><img src="${SITE}/logo.png" alt="" width="54" style="display:block;width:54px;height:auto;border:0"></td>
    <td><div style="font-family:${serif};font-size:24px;font-weight:bold;line-height:1.2;color:#FFFFFF">Indiaspora</div><div style="margin-top:3px;font-family:${sans};font-size:11px;letter-spacing:.14em;color:#D4A03A">THE HUB FOR INDIANS IN SWITZERLAND</div></td></tr></table></td></tr>
  <tr><td class="ny-pad" align="center" bgcolor="#A8185E" style="padding:52px 40px 46px;background-color:#A8185E;background-image:linear-gradient(125deg,#F28C28 0%,#C2185B 48%,#4338A8 100%)">
    <div style="font-family:${sans};font-size:13px;font-weight:bold;letter-spacing:.26em;color:#FFFFFF">✦ SEASON’S GREETINGS ✦</div>
    <h1 style="margin:14px 0 0;font-family:${serif};font-weight:bold;color:#FFFFFF"><span class="ny-title" style="display:block;font-size:50px;line-height:1.15">Happy New Year</span><span class="ny-year" style="display:block;font-size:88px;line-height:1.1;letter-spacing:.05em;color:#FFD166">${year}</span></h1>
    <p style="margin:16px 0 0;font-family:${sans};font-size:17px;line-height:1.5;color:#FFFFFF">Wishing you a joyful, healthy and prosperous year ahead</p>
    <div aria-hidden="true" style="margin-top:14px;font-size:22px;letter-spacing:.9em;padding-left:.9em;color:#FFD166">✽✽✽</div></td></tr>
  <tr><td>${bar(["#D4A03A", "#0F7B75", "#F28C28"], 4)}</td></tr>
  <tr><td class="ny-pad" style="padding:40px 40px 36px">
    ${text("Dear friends and partners,")}
    ${text(`As we welcome ${year}, we would like to thank you for being part of the Indiaspora community. Your trust, your contributions and your support have helped us build a place where Indians in Switzerland can find guidance, connect with one another and celebrate our shared culture.`)}
    ${text("May the new year bring you and your loved ones good health, happiness and success, and may it be a year of new beginnings, new friendships and shared celebrations.")}
    ${note}
    ${h("One wish, many languages", "center")}
    <div style="text-align:center">${wishes}</div>
    ${h(`Looking ahead to ${year}`, "left")}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate"><tr>${cards}</tr></table>
    <div style="height:28px;line-height:28px;font-size:0">&nbsp;</div>
    ${text("Thank you for being with us. We look forward to celebrating, learning and growing together in the year ahead.")}
    <table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:26px auto 34px"><tr><td bgcolor="#C2185B" style="border-radius:999px;background:#C2185B"><a href="${SITE}" style="display:inline-block;padding:14px 32px;font-family:${sans};font-size:15px;font-weight:bold;color:#FFFFFF;text-decoration:none">Visit indiaspora.ch</a></td></tr></table>
    <div style="border-top:2px solid #D4A03A;font-size:0;line-height:0">&nbsp;</div>
    <p style="margin:18px 0 0;font-family:${sans};font-size:15px;line-height:1.6;color:${ink}">With warm wishes,<br><strong style="font-family:${serif};font-size:19px">The Indiaspora Team</strong><br><a href="mailto:hello@indiaspora.ch" style="color:#0F7B75">hello@indiaspora.ch</a> · <a href="${SITE}" style="color:#0F7B75">www.indiaspora.ch</a></p></td></tr>
  <tr><td class="ny-pad" align="center" bgcolor="#1A1410" style="padding:22px 40px;background:#1A1410;font-family:${sans};font-size:12px;line-height:1.8;color:#C9BFB2"><span style="color:#D4A03A">Indiaspora · indiaspora.ch · Switzerland</span><br>Guides, events and business directory for the Indian community in Switzerland, in 14 languages.<br><a href="${SITE}/privacy" style="color:#F3E3C3">Privacy</a> · <a href="{{UNSUB}}" style="color:#F3E3C3">Unsubscribe</a></td></tr>
  <tr><td>${rainbow}</td></tr>
</table></td></tr></table></body></html>`;
}

export function customHtml(p: { title: string; message: string }) {
  return shell({ colors: ["#F97316", "#DC2626"], emoji: "🪔", title: p.title, sub: "Indiaspora", body: paras(p.message), cta: { label: "Visit Indiaspora ", href: SITE } });
}

export type WelcomeVariant = "associations" | "businesses" | "individuals";

const WELCOME: Record<WelcomeVariant, {
  title: string; sub: string; colors: [string, string]; emoji: string; subject: string;
  intro: string; features: [string, string, string][]; steps: [string, string, string, string][]; cta: { label: string; href: string };
}> = {
  associations: {
    title: "Bring your association to the whole community", sub: "Welcome to Indiaspora for associations, temples and student groups", colors: ["#C2410C", "#9F1239"], emoji: "🏛️",
    subject: "Welcome to Indiaspora: reach every Indian in Switzerland with your events",
    intro: "Namaste {{NAME}},\n\nIndiaspora is the community hub for Indians living in Switzerland. For an association, temple or student group it is a free place to be found, to announce your events and to meet people who are looking for exactly what you offer.",
    features: [
      ["📅", "Events calendar", "Every festival, cultural evening and meet-up in one place, across all cantons."],
      ["🤝", "Community pages", "Associations, spiritual centres, student groups and women's networks, listed by city."],
      ["🗺️", "City guides", "Zurich, Geneva, Basel, Bern and Lausanne, so newcomers find you in their own city."],
      ["📰", "News and weekly digest", "Your announcements can reach members through the Indiaspora weekly email."],
    ],
    steps: [
      ["📣", "Submit your event", "Send us the title, date, place and a poster. We review it and publish it on the events calendar.", `${SITE}/events/submit`],
      ["💬", "Ask the community", "Organising a first festival or dealing with permits and venues? Ask for advice from people who have done it.", `${SITE}/advice`],
      ["🏷️", "Promote a campaign", "Sponsorship drives, fundraisers or membership campaigns can be featured to the wider community.", `${SITE}/advertise`],
    ],
    cta: { label: "Submit your first event", href: `${SITE}/events/submit` },
  },
  businesses: {
    title: "Reach Switzerland's Indian community", sub: "Welcome to Indiaspora for businesses and professionals", colors: ["#1D4ED8", "#6D28D9"], emoji: "💼",
    subject: "Welcome to Indiaspora: put your business in front of the Indian community in Switzerland",
    intro: "Namaste {{NAME}},\n\nIndiaspora is where Indians in Switzerland look for restaurants, grocery stores, professionals, jobs and services. If you run a business or offer a service, this is a direct line to the people who need it.",
    features: [
      ["🍛", "Food and grocery", "Restaurants, caterers and grocery stores people search for every week."],
      ["💼", "Business network", "Networking groups, startups and professional services, with jobs and the chamber of commerce."],
      ["🏠", "Living guide", "Housing, banking, insurance, tax and legal pages that newcomers read first."],
      ["📅", "Events", "Sponsor or list an event to meet the community in person."],
    ],
    steps: [
      ["📢", "Promote your business", "Banners, newsletter features, sponsored content and event listings. Tell us your goal and audience.", `${SITE}/advertise`],
      ["📣", "List an event", "Hosting a launch, workshop or concert? Submit it to the events calendar.", `${SITE}/events/submit`],
      ["💬", "Seek advice", "Setting up in Switzerland or hiring? Ask the community for practical guidance.", `${SITE}/advice`],
    ],
    cta: { label: "Promote your business", href: `${SITE}/advertise` },
  },
  individuals: {
    title: "Your guide to Indian life in Switzerland", sub: "Welcome to Indiaspora", colors: ["#F97316", "#DC2626"], emoji: "🪔",
    subject: "Welcome to Indiaspora: everything for the Indian community in Switzerland",
    intro: "Namaste {{NAME}},\n\nIndiaspora brings together what Indians in Switzerland look for: where to eat and shop, which festivals are near you, how to handle permits, housing and health insurance, and who to ask when you are stuck.",
    features: [
      ["📅", "Events near you", "Diwali, Holi, Garba, concerts and meet-ups across all cantons."],
      ["🍛", "Food and grocery", "Indian restaurants, caterers and grocery stores by city."],
      ["🏠", "Living guide", "First 30 days, permits, Krankenkasse, taxes, housing, banking and more."],
      ["🤝", "Community", "Associations, temples, student and women's groups, plus city guides and news."],
    ],
    steps: [
      ["🙋", "Join and log in", "Create your free profile to follow the community and get the weekly digest.", `${SITE}/join`],
      ["💬", "Seek advice", "Ask a question about moving, paperwork, schools or work. People who have been there reply.", `${SITE}/advice`],
      ["📣", "Share an event", "Organising a gathering or festival? Submit it so everyone can find it.", `${SITE}/events/submit`],
    ],
    cta: { label: "Join the community", href: `${SITE}/join` },
  },
};

export function welcomeHtml(variant: WelcomeVariant, note?: string) {
  const w = WELCOME[variant];
  const feats = w.features.map(([i, t, d]) =>
    `<td width="50%" valign="top" style="padding:6px"><div style="padding:14px;border:1px solid #EAE4DA;border-radius:12px;height:100%"><div style="font-size:22px">${i}</div><div style="font-weight:700;font-size:14px;color:#1A1410;margin-top:6px">${esc(t)}</div><div style="font-size:12.5px;color:#5C524A;margin-top:4px;line-height:1.5">${esc(d)}</div></div></td>`);
  const grid = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${feats[0]}${feats[1]}</tr><tr>${feats[2]}${feats[3]}</tr></table>`;
  const steps = w.steps.map(([i, t, d, href]) =>
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:10px;background:#FBF3E8;border-radius:12px"><tr>
      <td width="52" align="center" valign="top" style="padding:14px 0 14px 12px;font-size:24px">${i}</td>
      <td style="padding:14px"><div style="font-weight:700;font-size:15px;color:#1A1410">${esc(t)}</div><div style="font-size:13px;color:#3F3832;margin-top:3px;line-height:1.55">${esc(d)}</div>
      <a href="${href}" style="display:inline-block;margin-top:8px;font-size:13px;font-weight:700;color:#C2410C;text-decoration:none">Go to this page</a></td></tr></table>`).join("");
  const forward = `<div style="margin-top:24px;padding:18px 20px;border-radius:14px;background:#1A1410;text-align:center">
    <div style="font-size:16px;font-weight:800;color:#fff">Please forward this welcome</div>
    <div style="font-size:13px;color:#E8DFD3;margin-top:6px;line-height:1.55">Send it to your friends and family in Switzerland. The more of us who are here, the more useful this community becomes for everyone.</div></div>`;
  const body = paras(w.intro) + (note?.trim() ? paras(note.trim()) : "") + h2("What you'll find") + grid + h2("How to get started") + steps + forward;
  return shell({ colors: w.colors, emoji: w.emoji, title: w.title, sub: w.sub, body, cta: w.cta, share: shareRow("Welcome to Indiaspora, the community hub for Indians in Switzerland") });
}
export const welcomeSubject = (v: WelcomeVariant) => WELCOME[v].subject;
