// Extra details sent with every website lead (see sendLead.js):
//   clinic       — which VAMA clinic the patient wants (form dropdown)
//   landingPage  — the first page the visitor opened on this visit
//   cameFrom     — how they reached the site (Google search, Google Ads, Facebook…)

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
  let host = "";
  try {
    host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : "";
  } catch {
    host = "";
  }
  if (!host || host.endsWith("vamaclinics.com")) return "Direct";
  if (host.includes("google.")) return "Google Search";
  if (host.includes("bing.")) return "Bing Search";
  if (host.includes("facebook.") || host.includes("instagram.") || host === "l.facebook.com" || host === "lm.facebook.com") return "Facebook/Instagram";
  if (host.includes("youtube.")) return "YouTube";
  if (host.includes("chatgpt.") || host.includes("openai.") || host.includes("perplexity.")) return `AI search (${host})`;
  return host;
}

// Call once when the site loads (src/main.jsx). Keeps the first page and the
// source for the whole visit (browser tab session).
export function captureVisit() {
  if (typeof window === "undefined") return;
  try {
    if (sessionStorage.getItem(KEY)) return;
    sessionStorage.setItem(KEY, JSON.stringify({ landingPage: window.location.pathname, cameFrom: detectSource() }));
  } catch {
    /* storage blocked — leads still send without these details */
  }
}

export function getVisit() {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (v) return v;
  } catch {
    /* ignore */
  }
  if (typeof window === "undefined") return { landingPage: "", cameFrom: "" };
  return { landingPage: window.location.pathname, cameFrom: detectSource() };
}
