// Extra details sent with every website lead (see sendLead.js):
//   clinic       — which VAMA clinic the patient wants (form dropdown)
//   landingPage  — the first page the visitor opened on this visit
//   cameFrom     — detailed source (UTM tags or referring site)
//   channel      — simple bucket for Privyr: Google Ads, Meta Ads, Organic - Google, Direct…

export const CLINIC_OPTIONS = [
  "Noida",
  "Indirapuram (Ghaziabad)",
  "Lajpat Nagar (Delhi)",
  "Lucknow – Gomti Nagar",
  "Lucknow – Ashiyana",
  "Kanpur",
  "Agra",
  "Wave City (Ghaziabad)",
];

// Picks the clinic that matches the page the visitor is on, so location pages
// arrive with the right clinic already selected. Returns "" when unknown.
export function clinicFromPath(pathname = "") {
  const p = pathname.toLowerCase();
  if (p.includes("ashiyana")) return "Lucknow – Ashiyana";
  if (p.includes("lucknow")) return "Lucknow – Gomti Nagar";
  if (p.includes("indirapuram")) return "Indirapuram (Ghaziabad)";
  if (p.includes("lajpat-nagar")) return "Lajpat Nagar (Delhi)";
  if (p.includes("wave-city")) return "Wave City (Ghaziabad)";
  if (p.includes("noida")) return "Noida";
  if (p.includes("kanpur")) return "Kanpur";
  if (p.includes("agra")) return "Agra";
  return "";
}

const KEY = "vama_visit";

function referrerHost() {
  try {
    return document.referrer ? new URL(document.referrer).hostname.toLowerCase() : "";
  } catch {
    return "";
  }
}

const PAID_MEDIUMS = ["cpc", "ppc", "paid", "paidsocial", "paid_social", "paid-social", "ads", "ad", "cpm", "display", "sponsored"];
const META_SOURCES = ["facebook", "fb", "instagram", "ig", "meta", "an", "msg"];

// Detailed source of this visit, e.g. "google / cpc / kanpur-hair" or "Google Search".
function detectSource() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("gclid") || params.get("gbraid") || params.get("wbraid")) return "Google Ads";
  const utmSource = params.get("utm_source");
  if (utmSource) {
    const medium = params.get("utm_medium");
    const campaign = params.get("utm_campaign");
    return [utmSource, medium, campaign].filter(Boolean).join(" / ");
  }
  if (params.get("fbclid")) return "Facebook/Instagram";
  const host = referrerHost();
  if (!host || host.endsWith("vamaclinics.com")) return "Direct";
  if (host.includes("google.")) return "Google Search";
  if (host.includes("bing.")) return "Bing Search";
  if (host.includes("facebook.") || host.includes("instagram.")) return "Facebook/Instagram";
  if (host.includes("youtube.")) return "YouTube";
  if (host.includes("chatgpt.") || host.includes("openai.") || host.includes("perplexity.")) return `AI search (${host})`;
  return host;
}

// Simple lead channel shown first in Privyr:
//   Google Ads | Meta Ads | Paid Ad (other) | Organic - Google | Organic - Bing |
//   Organic - Facebook/Instagram | Organic - YouTube | Organic - AI Search |
//   Referral - <site> | Direct
function detectChannel() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("gclid") || params.get("gbraid") || params.get("wbraid")) return "Google Ads";
  const src = (params.get("utm_source") || "").toLowerCase();
  const med = (params.get("utm_medium") || "").toLowerCase();
  const isPaid = PAID_MEDIUMS.includes(med);
  if (src) {
    const isMeta = META_SOURCES.includes(src) || ["facebook", "instagram", "meta"].some((m) => src.includes(m));
    if (isMeta && (isPaid || params.get("fbclid"))) return "Meta Ads";
    if (src.includes("google") && isPaid) return "Google Ads";
    if (isPaid) return `Paid Ad (${src})`;
    if (isMeta) return "Organic - Facebook/Instagram";
    if (src.includes("google")) return "Organic - Google";
    return `Campaign (${src})`;
  }
  // Meta adds fbclid to both ad clicks and normal post/bio link clicks.
  if (params.get("fbclid")) return "Facebook/Instagram (ad or post)";
  const host = referrerHost();
  if (!host || host.endsWith("vamaclinics.com")) return "Direct";
  if (host.includes("google.")) return "Organic - Google";
  if (host.includes("bing.")) return "Organic - Bing";
  if (host.includes("facebook.") || host.includes("instagram.")) return "Organic - Facebook/Instagram";
  if (host.includes("youtube.")) return "Organic - YouTube";
  if (host.includes("chatgpt.") || host.includes("openai.") || host.includes("perplexity.")) return "Organic - AI Search";
  return `Referral - ${host}`;
}

// Call once when the site loads (src/main.jsx). Keeps the first page and the
// source for the whole visit (browser tab session).
export function captureVisit() {
  if (typeof window === "undefined") return;
  try {
    if (sessionStorage.getItem(KEY)) return;
    sessionStorage.setItem(KEY, JSON.stringify({ landingPage: window.location.pathname, cameFrom: detectSource(), channel: detectChannel() }));
  } catch {
    /* storage blocked — leads still send without these details */
  }
}

export function getVisit() {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (v) return v.channel ? v : { ...v, channel: detectChannel() };
  } catch {
    /* ignore */
  }
  if (typeof window === "undefined") return { landingPage: "", cameFrom: "", channel: "" };
  return { landingPage: window.location.pathname, cameFrom: detectSource(), channel: detectChannel() };
}
