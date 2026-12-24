import { HOLI } from "./holiData";
import { LABELS } from "./holiLabels";
import HoliView from "./HoliView";

const BASE = "https://www.raahexperiences.in";
const URL = `${BASE}/experiences/${HOLI.slug}`;
const URL_ES = `${BASE}/experiences/holi-en-jaipur`;
const META_TITLE = "Holi with a Local Family in Jaipur 2027";
const META_DESC =
  "Holi 2027 in Jaipur with a local family: organic colours, music, dancing and an evening dinner at Raah's farmhouse. From ₹1,500 per person.";

export const metadata = {
  title: META_TITLE,
  description: META_DESC,
  alternates: { canonical: URL, languages: { en: URL, es: URL_ES, "x-default": URL } },
  openGraph: { title: `${META_TITLE} | Raah Experiences`, description: META_DESC, url: URL, type: "website" },
  twitter: { card: "summary_large_image", title: `${META_TITLE} | Raah Experiences`, description: META_DESC },
};

export default function HoliPage() {
  return <HoliView d={HOLI} t={LABELS.en} url={URL} lang="en" metaDesc={META_DESC} />;
}
