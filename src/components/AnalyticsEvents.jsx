"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

/* One click listener for the whole site: WhatsApp, booking, phone and email clicks.
   Sends only the page path and the experience name, never personal details. */
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const page = window.location.pathname;
      if (/wa\.me|api\.whatsapp\.com/.test(href)) {
        track("whatsapp_click", { page_path: page });
      } else if (href.startsWith("tel:")) {
        track("phone_click", { page_path: page });
      } else if (href.startsWith("mailto:")) {
        track("email_click", { page_path: page });
      } else if (/^\/contact(\?|$)/.test(href) || /^https:\/\/www\.raahexperiences\.in\/contact/.test(href)) {
        let experience = "";
        try { experience = new URL(href, window.location.origin).searchParams.get("experience") || ""; } catch {}
        track("book_click", { page_path: page, experience: experience || "(none)" });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
