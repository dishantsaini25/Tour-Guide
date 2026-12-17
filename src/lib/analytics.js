// Google Analytics 4 helpers. Never send names, emails or phone numbers here.
export const GA_ID = "G-9PDQ9DHRVL";
export const CONSENT_KEY = "raah_consent"; // "granted" | "denied"
export const OPEN_CONSENT_EVENT = "raah:open-consent";

export function track(event, params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", event, params);
}

export function setConsent(choice) {
  const granted = choice === "granted";
  try { localStorage.setItem(CONSENT_KEY, choice); } catch {}
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
  }
}

export function openConsentSettings() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
