import { getVisit } from "./leadContext";

// Sends a form lead to /api/lead (which forwards it to Privyr).
// keepalive lets the request finish even while the page navigates / WhatsApp opens.
export function sendLead({ name, phone, email = "", service = "", message = "", clinic = "", source = "Website" }) {
  try {
    const visit = getVisit();
    try {
      sessionStorage.setItem("vama_lead_sent", "1");
    } catch {
      /* ignore */
    }
    return fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        name,
        phone,
        email,
        service,
        message,
        clinic,
        source,
        page: typeof window !== "undefined" ? window.location.pathname : "",
        landingPage: visit.landingPage || "",
        cameFrom: visit.cameFrom || "",
        channel: visit.channel || "",
      }),
    }).catch((err) => console.error("Lead submission error:", err));
  } catch (err) {
    console.error("Lead submission error:", err);
    return Promise.resolve();
  }
}
