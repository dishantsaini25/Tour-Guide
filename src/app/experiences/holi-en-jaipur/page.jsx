import { HOLI_ES } from "../holi-with-a-local-family-jaipur/holiDataEs";
import { LABELS } from "../holi-with-a-local-family-jaipur/holiLabels";
import HoliView from "../holi-with-a-local-family-jaipur/HoliView";
import SetPageLang from "@/components/SetPageLang";

const BASE = "https://www.raahexperiences.in";
const URL = `${BASE}/experiences/holi-en-jaipur`;
const URL_EN = `${BASE}/experiences/holi-with-a-local-family-jaipur`;
const META_TITLE = "Holi en Jaipur 2027 con una familia local";
const META_DESC =
  "Vive el festival Holi 2027 en Jaipur con una familia local: colores orgánicos, música, baile, bebidas tradicionales y cena. Desde ₹1.500 por persona.";

export const metadata = {
  title: META_TITLE,
  description: META_DESC,
  alternates: { canonical: URL, languages: { en: URL_EN, es: URL, "x-default": URL_EN } },
  openGraph: { title: `${META_TITLE} | Raah Experiences`, description: META_DESC, url: URL, type: "website", locale: "es_ES" },
  twitter: { card: "summary_large_image", title: `${META_TITLE} | Raah Experiences`, description: META_DESC },
};

export default function HoliPageEs() {
  return (
    <>
      <SetPageLang lang="es" />
      <HoliView d={HOLI_ES} t={LABELS.es} url={URL} lang="es" metaDesc={META_DESC} />
    </>
  );
}
