import Script from "next/script";
import { GA_ID, CONSENT_KEY } from "@/lib/analytics";
import AnalyticsEvents from "./AnalyticsEvents";

// EEA countries, UK and Switzerland: analytics stays off until the visitor accepts.
const CONSENT_REGIONS = [
  "AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL",
  "PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH",
];

// Consent Mode v2. Advertising storage is always denied: Raah does not use ad cookies.
const BOOT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  analytics_storage: 'denied', region: ${JSON.stringify(CONSENT_REGIONS)}, wait_for_update: 500
});
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  analytics_storage: 'granted'
});
try {
  var c = localStorage.getItem('${CONSENT_KEY}');
  if (c === 'granted' || c === 'denied') gtag('consent', 'update', { analytics_storage: c });
} catch (e) {}
gtag('set', 'ads_data_redaction', true);
gtag('js', new Date());
gtag('config', '${GA_ID}');
`;

export default function Analytics() {
  return (
    <>
      <Script id="ga-consent-boot" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: BOOT }} />
      <Script id="ga-gtag" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <AnalyticsEvents />
    </>
  );
}
