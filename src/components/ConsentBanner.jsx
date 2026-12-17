"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_KEY, OPEN_CONSENT_EVENT, setConsent } from "@/lib/analytics";

/* Cookie choice for Google Analytics. Shown once; the "Cookie settings" link in the
   footer opens it again. No advertising cookies are used on the site. */
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem(CONSENT_KEY); } catch {}
    if (saved !== "granted" && saved !== "denied") setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("consent-open", open);
  }, [open]);

  if (!open) return null;

  const choose = (c) => { setConsent(c); setOpen(false); };

  return (
    <div className="cb" role="dialog" aria-live="polite" aria-label="Cookie choice">
      <style>{`
        .cb{position:fixed;z-index:9000;left:max(12px,env(safe-area-inset-left,0px));right:max(12px,env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));
          margin:0 auto;max-width:720px;background:#1A1209;color:#FFFDE7;border-radius:18px;padding:16px 18px;box-shadow:0 16px 40px -12px rgba(0,0,0,.55);
          display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-family:"DM Sans",system-ui,sans-serif}
        .cb p{margin:0;flex:1 1 300px;min-width:0;font-size:.88rem;line-height:1.55;color:rgba(255,253,231,.88)}
        .cb a{color:#FFB347;text-decoration:underline;text-underline-offset:2px}
        .cb-btns{display:flex;gap:8px;flex:0 0 auto}
        .cb button{min-height:42px;padding:0 18px;border-radius:999px;font-weight:700;font-size:.88rem;cursor:pointer;border:1.5px solid transparent}
        .cb-yes{background:#FF8C00;color:#fff}
        .cb-no{background:transparent;color:#FFFDE7;border-color:rgba(255,253,231,.45)!important}
        .cb button:focus-visible{outline:3px solid #FFB347;outline-offset:2px}
        @media (max-width:479px){.cb-btns{flex:1 1 100%}.cb-btns button{flex:1}}
        .consent-open .holi-bar,.consent-open .mobile-book-bar{visibility:hidden}
      `}</style>
      <p>
        We use Google Analytics cookies to understand how visitors use our website, so we can improve it.
        We do not use advertising cookies. See our <Link href="/privacy">Privacy Policy</Link>.
      </p>
      <div className="cb-btns">
        <button type="button" className="cb-no" onClick={() => choose("denied")}>Decline</button>
        <button type="button" className="cb-yes" onClick={() => choose("granted")}>Accept</button>
      </div>
    </div>
  );
}
