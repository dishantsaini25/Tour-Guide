import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, X, Sparkles } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import FAQAccordion from "@/components/FAQAccordion";
import { getExperienceBySlug } from "@/data/experiences";
import { cloudImg } from "@/lib/cloudinaryImage";
import { HOLI } from "./holiData";
import { HoliCountdown, HoliBarWatcher } from "./HoliClient";

const BASE = "https://www.raahexperiences.in";
const URL = `${BASE}/experiences/${HOLI.slug}`;
const META_TITLE = "Holi with a Local Family in Jaipur 2027";
const META_DESC =
  "Celebrate Holi 2027 in Jaipur with a local family at Raah's farmhouse: organic colours, music, dancing, traditional drinks and an evening dinner. From ₹1,500 per person.";

export const metadata = {
  title: META_TITLE,
  description: META_DESC,
  alternates: { canonical: URL },
  openGraph: { title: `${META_TITLE} | Raah Experiences`, description: META_DESC, url: URL, type: "website" },
  twitter: { card: "summary_large_image", title: `${META_TITLE} | Raah Experiences`, description: META_DESC },
};

const PF = "Fraunces,Georgia,serif";
const IN = "DM Sans,system-ui,sans-serif";

function bookHref() {
  const p = new URLSearchParams({ experience: HOLI.bookingName, date: HOLI.date });
  return `/contact?${p.toString()}`;
}
const WA = `https://wa.me/919929992539?text=${encodeURIComponent(
  `Hello! I'd like to book "${HOLI.name}" on ${HOLI.dateLabel} with Raah India Experiences.`
)}`;

export default function HoliPage() {
  const around = HOLI.aroundHoli
    .map((a) => ({ ...a, exp: getExperienceBySlug(a.slug) }))
    .filter((a) => a.exp);


  const eventLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${HOLI.name}: ${HOLI.title}`,
    description: META_DESC,
    startDate: HOLI.date,
    endDate: HOLI.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: "Sri Sri Villa, Raah's farmhouse", address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" } },
    organizer: { "@type": "Organization", name: "Raah India Experiences", url: BASE },
    url: URL,
    offers: { "@type": "AggregateOffer", lowPrice: HOLI.lowPriceINR, highPrice: HOLI.highPriceINR, priceCurrency: "INR", url: URL, availability: "https://schema.org/InStock" },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOLI.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const crumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Experiences", item: `${BASE}/experiences` },
      { "@type": "ListItem", position: 3, name: HOLI.title, item: URL },
    ],
  };

  return (
    <div className="holi">
      <style>{CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />

      {/* ── Hero ── */}
      <section className="holi-hero">
        <div className="holi-clouds" aria-hidden="true">
          <span className="c c1" /><span className="c c2" /><span className="c c3" /><span className="c c4" /><span className="c c5" />
        </div>
        <div className="holi-wrap holi-hero-in">
          <nav className="holi-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span><Link href="/experiences">Experiences</Link><span>/</span><span aria-current="page">Holi</span>
          </nav>
          <p className="holi-eyebrow"><Sparkles size={14} /> {HOLI.name} · {HOLI.dateLabel}</p>
          <h1 className="holi-h1">
            Holi with a <span className="holi-grad">Local Family</span> in Jaipur
          </h1>
          <p className="holi-lead">{HOLI.intro}</p>
          <div className="holi-hero-ctas">
            <Link href={bookHref()} className="holi-btn holi-btn-main">Book your Holi <ArrowRight size={16} /></Link>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="holi-btn holi-btn-wa"><WhatsAppIcon size={18} /> WhatsApp us</a>
          </div>
          <div className="holi-hero-meta">
            <HoliCountdown date={HOLI.date} />
            <span className="holi-dot" aria-hidden="true" />
            <span>{HOLI.eveLabel}</span>
          </div>
        </div>
      </section>

      {/* ── Quick facts ── */}
      <section className="holi-wrap">
        <ul className="holi-facts">
          {HOLI.facts.map((f, i) => (
            <li key={f.label} className={`hf hf-${i % 4}`}>
              <span className="hf-l">{f.label}</span>
              <span className="hf-v">{f.value}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Timeline ── */}
      <section className="holi-wrap holi-sec">
        <p className="holi-kicker">How the day unfolds</p>
        <h2 className="holi-h2">Your Holi day with Raah</h2>
        <ol className="holi-time">
          {HOLI.timeline.map((t, i) => (
            <li key={t.title} className={`ht ht-${i % 4}`}>
              <span className="ht-n">{i + 1}</span>
              <div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Photos from past Holi ── */}
      {HOLI.photos.length > 0 && (
        <section className="holi-wrap holi-sec holi-photosec">
          <p className="holi-kicker">From past celebrations</p>
          <h2 className="holi-h2">Holi with Raah guests and the family</h2>
          <div className="holi-photos">
            {HOLI.photos.map((p, i) => (
              <div key={p.src} className={`hp hp-${i}`}><Image src={cloudImg(p.src)} alt={p.alt} fill sizes="(max-width:640px) 50vw, 33vw" style={{ objectFit: "cover", objectPosition: "center 30%" }} /></div>
            ))}
          </div>
        </section>
      )}

      {/* ── Pricing ── */}
      {HOLI.pricing.length > 0 && (
        <section className="holi-band" id="book">
          <div className="holi-wrap holi-sec">
            <p className="holi-kicker">Price</p>
            <h2 className="holi-h2">The more friends you bring, the less you pay</h2>
            <ul className="holi-prices">
              {HOLI.pricing.map((t) => (
                <li key={t.guests} className={`hpr hpr-${t.colour}`}>
                  <span className="hpr-g">{t.guests}</span>
                  <span className="hpr-p">{t.price}</span>
                  <span className="hpr-u">{t.unit}</span>
                </li>
              ))}
            </ul>
            <ul className="holi-pnotes">
              {HOLI.pricingNotes.map((n) => <li key={n}>{n}</li>)}
            </ul>
            <div className="holi-price-cta">
              <Link href={bookHref()} className="holi-btn holi-btn-main">Book your Holi <ArrowRight size={16} /></Link>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="holi-btn holi-btn-wa"><WhatsAppIcon size={18} /> WhatsApp us</a>
            </div>
            <p className="holi-note">Free to enquire · We reply personally within 24 hours · Holi dates fill up early</p>
          </div>
        </section>
      )}

      {/* ── Included + good to know ── */}
      <section className="holi-wrap holi-sec holi-two">
        {HOLI.included.length > 0 && (
          <div className="holi-card">
            <h2 className="holi-h3">What is included</h2>
            <ul className="holi-ticks">
              {HOLI.included.map((x) => <li key={x}><Check size={16} /> {x}</li>)}
            </ul>
            {HOLI.notIncluded?.length > 0 && (
              <>
                <h3 className="holi-h4">Not included</h3>
                <ul className="holi-ticks holi-crosses">
                  {HOLI.notIncluded.map((x) => <li key={x}><X size={16} /> {x}</li>)}
                </ul>
              </>
            )}
          </div>
        )}
        <div className="holi-card holi-card-alt">
          <h2 className="holi-h3">Good to know</h2>
          <ul className="holi-bullets">
            {HOLI.goodToKnow.map((x) => <li key={x}>{x}</li>)}
          </ul>
          <p className="holi-more">
            New to Holi? Read our guide to <Link href="/journal/holi-in-jaipur">Holi in Jaipur</Link> and{" "}
            <Link href="/journal/what-to-wear-in-jaipur">what to wear in Jaipur</Link>.
          </p>
        </div>
      </section>

      {/* ── Around Holi ── */}
      {around.length > 0 && (
        <section className="holi-wrap holi-sec">
          <p className="holi-kicker">Make it a Holi trip</p>
          <h2 className="holi-h2">Tours the day before and after Holi</h2>
          <div className="holi-around">
            {around.map(({ slug, name, when, text, exp }) => (
              <Link key={slug} href={`/experiences/${slug}`} className="ha">
                <div className="ha-img">
                  <Image src={cloudImg(exp.heroImage)} alt={exp.heroAlt || name} fill sizes="(max-width:640px) 100vw, 33vw" style={{ objectFit: "cover" }} />
                </div>
                <div className="ha-body">
                  <span className="ha-when">{when}</span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                  <span className="ha-link">See the experience <ArrowRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
          {HOLI.guestPhotos?.length > 0 && (
            <div className="holi-guests">
              {HOLI.guestPhotos.map((p) => (
                <figure key={p.src} className="hg">
                  <div className="hg-img"><Image src={cloudImg(p.src)} alt={p.alt} fill sizes="(max-width:640px) 50vw, 33vw" style={{ objectFit: "cover", objectPosition: "center 30%" }} /></div>
                  <figcaption>{p.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ── FAQ ── */}
      <section className="holi-wrap holi-sec holi-faq">
        <p className="holi-kicker">Questions</p>
        <h2 className="holi-h2">Holi with Raah: FAQs</h2>
        <FAQAccordion items={HOLI.faqs} />
      </section>

      {/* ── Final CTA ── */}
      <section className="holi-final">
        <div className="holi-clouds" aria-hidden="true"><span className="c c2" /><span className="c c4" /><span className="c c5" /></div>
        <div className="holi-wrap holi-final-in">
          <h2>Spend Holi with a family, not a crowd</h2>
          <p>{HOLI.dateLabel} · Organic colours, music, dance and an evening dinner with a Jaipur family · From ₹1,500 per person</p>
          <div className="holi-final-ctas">
            <Link href={bookHref()} className="holi-btn holi-btn-light">Book your Holi <ArrowRight size={16} /></Link>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="holi-btn holi-btn-ghost"><WhatsAppIcon size={18} /> WhatsApp us</a>
          </div>
        </div>
      </section>

      {/* ── Sticky mobile bar ── */}
      <HoliBarWatcher />
      <div className="holi-bar" role="complementary" aria-label="Book Holi">
        <div className="holi-bar-txt"><strong>22 March</strong><span>From ₹1,500 per person</span></div>
        <Link href={bookHref()} className="holi-bar-book">Book</Link>
        <a href={WA} target="_blank" rel="noopener noreferrer" className="holi-bar-wa" aria-label="WhatsApp us"><WhatsAppIcon size={20} /></a>
      </div>
    </div>
  );
}

const CSS = `
.holi{--pk:#E5197D;--yl:#FFC531;--gr:#1FA35A;--bl:#2F7DE1;--pu:#8E3BD1;--or:#FF8C00;--ch:#1A1209;--mu:#6B5B2E;--cr:#FFFBF0;
  font-family:${IN};color:var(--ch);background:var(--cr);overflow-x:clip}
.holi *{box-sizing:border-box}
.holi-wrap{width:100%;max-width:1120px;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.holi-sec{padding-block:clamp(40px,7vw,80px)}
.holi-kicker{font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--pk);font-weight:700;margin:0 0 8px}
.holi-h2{font-family:${PF};font-size:clamp(1.6rem,4.2vw,2.5rem);line-height:1.15;margin:0 0 clamp(20px,3vw,32px);text-wrap:balance}
.holi-h3{font-family:${PF};font-size:1.35rem;margin:0 0 14px}

/* Colour clouds */
.holi-clouds{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.holi-clouds .c{position:absolute;border-radius:50%;filter:blur(48px);opacity:.55;animation:holiFloat 14s ease-in-out infinite alternate}
.c1{width:46vw;height:46vw;max-width:520px;max-height:520px;background:var(--pk);top:-12%;left:-10%}
.c2{width:38vw;height:38vw;max-width:440px;max-height:440px;background:var(--yl);top:-8%;right:-8%;animation-delay:-3s!important}
.c3{width:34vw;height:34vw;max-width:400px;max-height:400px;background:var(--gr);bottom:-18%;left:22%;animation-delay:-6s!important}
.c4{width:30vw;height:30vw;max-width:360px;max-height:360px;background:var(--bl);bottom:-14%;right:4%;animation-delay:-9s!important}
.c5{width:24vw;height:24vw;max-width:300px;max-height:300px;background:var(--pu);top:30%;right:30%;opacity:.35!important;animation-delay:-4s!important}
@keyframes holiFloat{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(3%,4%,0) scale(1.08)}}
@media (prefers-reduced-motion:reduce){.holi-clouds .c{animation:none}}

/* Hero */
.holi-hero{position:relative;padding-top:clamp(104px,14vw,150px);padding-bottom:clamp(48px,8vw,96px);background:
  radial-gradient(circle at 12% 70%,rgba(229,25,125,.18) 0 2px,transparent 3px) 0 0/38px 38px,
  radial-gradient(circle at 70% 20%,rgba(31,163,90,.18) 0 2px,transparent 3px) 0 0/52px 52px, var(--cr)}
.holi-hero-in{position:relative;z-index:1;text-align:center;display:flex;flex-direction:column;align-items:center}
.holi-crumbs{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-size:.78rem;color:var(--mu);margin-bottom:18px}
.holi-crumbs a{color:var(--mu);text-decoration:none}.holi-crumbs a:hover{color:var(--pk)}
.holi-eyebrow{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.75);backdrop-filter:blur(6px);border:1px solid rgba(229,25,125,.25);
  color:var(--pk);font-weight:700;font-size:.8rem;padding:7px 14px;border-radius:999px;margin:0 0 18px;text-align:center}
.holi-h1{font-family:${PF};font-weight:700;font-size:clamp(2.1rem,7.4vw,4.6rem);line-height:1.05;margin:0 0 18px;max-width:14ch;text-wrap:balance;letter-spacing:-.01em}
.holi-grad{background:linear-gradient(90deg,var(--pk),var(--or) 40%,var(--yl) 60%,var(--gr) 80%,var(--bl));-webkit-background-clip:text;background-clip:text;color:transparent}
.holi-lead{font-size:clamp(1rem,2.3vw,1.15rem);line-height:1.7;color:#3d3220;max-width:62ch;margin:0 0 26px}
.holi-hero-ctas{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;width:100%}
.holi-hero-meta{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;margin-top:18px;font-size:.85rem;color:var(--mu)}
.holi-count{background:var(--ch);color:#fff;padding:6px 12px;border-radius:999px;font-size:.82rem}
.holi-count strong{color:var(--yl)}
.holi-dot{width:5px;height:5px;border-radius:50%;background:var(--pk)}

/* Buttons */
.holi-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:50px;padding:0 24px;border-radius:999px;font-weight:700;font-size:.98rem;text-decoration:none;transition:transform .15s ease,box-shadow .15s ease}
.holi-btn:hover{transform:translateY(-1px)}
.holi-btn:focus-visible{outline:3px solid var(--bl);outline-offset:3px}
.holi-btn-main{background:linear-gradient(90deg,var(--pk),var(--or));color:#fff;box-shadow:0 10px 24px -10px rgba(229,25,125,.7)}
.holi-btn-wa{background:#fff;color:#128C7E;border:1.5px solid #25D366}
.holi-btn-light{background:#fff;color:var(--pk)}
.holi-btn-ghost{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.8)}
@media (max-width:479px){.holi-hero-ctas .holi-btn{flex:1 1 100%}}

/* Facts */
.holi-facts{list-style:none;padding:0;margin:clamp(-28px,-3vw,-18px) 0 0;position:relative;z-index:2;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media (min-width:768px){.holi-facts{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}}
.hf{background:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 8px 24px -16px rgba(26,18,9,.35);border-top:4px solid var(--pk);min-width:0}
.hf-1{border-top-color:var(--yl)}.hf-2{border-top-color:var(--gr)}.hf-3{border-top-color:var(--bl)}
.hf-l{display:block;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:var(--mu);margin-bottom:4px}
.hf-v{display:block;font-weight:700;font-size:.95rem;line-height:1.35;overflow-wrap:anywhere}

/* Timeline */
.holi-time{list-style:none;padding:0;margin:0;display:grid;gap:14px}
@media (min-width:900px){.holi-time{grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}}
.ht{display:flex;gap:14px;align-items:flex-start;background:#fff;border-radius:18px;padding:18px;min-width:0}
@media (min-width:900px){.ht{flex-direction:column}}
.ht-n{flex:0 0 auto;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-family:${PF};font-weight:700;font-size:1.1rem;color:#fff;background:var(--pk)}
.ht-1 .ht-n{background:var(--yl);color:var(--ch)}.ht-2 .ht-n{background:var(--gr)}.ht-3 .ht-n{background:var(--bl)}
.ht h3{font-family:${PF};font-size:1.1rem;margin:2px 0 6px}
.ht p{margin:0;color:#4a3d27;line-height:1.6;font-size:.94rem}

/* Slots band */
.holi-band{background:linear-gradient(135deg,#FFE3F0 0%,#FFF4D6 50%,#E2F6EA 100%)}
.holi-slots{display:grid;gap:16px}
@media (min-width:720px){.holi-slots.n2{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}}
.hs{background:#fff;border-radius:22px;padding:22px;display:flex;flex-direction:column;gap:10px;border:2px solid transparent;min-width:0;
  background-image:linear-gradient(#fff,#fff),linear-gradient(135deg,var(--pk),var(--yl));background-origin:border-box;background-clip:padding-box,border-box}
.hs-green{background-image:linear-gradient(#fff,#fff),linear-gradient(135deg,var(--gr),var(--bl))}
.hs-top{display:flex;align-items:center;gap:10px}
.hs-top h3{font-family:${PF};font-size:1.35rem;margin:0}
.hs-ico{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:#FFE3F0;color:var(--pk)}
.hs-green .hs-ico{background:#E2F6EA;color:var(--gr)}
.hs-time{margin:0;font-weight:700;color:var(--mu)}
.hs-blurb{margin:0;line-height:1.6;color:#4a3d27}
.hs-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:auto;padding-top:8px}
.hs-price{margin:0;font-size:.8rem;color:var(--mu)}.hs-price strong{font-family:${PF};font-size:1.8rem;color:var(--ch)}
.hs-btn{min-height:46px}
@media (max-width:479px){.hs-btn{flex:1 1 100%}}
.holi-note{text-align:center;font-size:.82rem;color:var(--mu);margin:18px 0 0}

/* Pricing */
.holi-prices{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
@media (min-width:900px){.holi-prices{grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}}
.hpr{background:#fff;border-radius:20px;padding:18px 16px;display:flex;flex-direction:column;gap:2px;min-width:0;border-bottom:5px solid var(--pk);box-shadow:0 10px 26px -18px rgba(26,18,9,.4)}
.hpr-yellow{border-bottom-color:var(--yl)}.hpr-green{border-bottom-color:var(--gr)}.hpr-blue{border-bottom-color:var(--bl)}
.hpr-g{font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;color:var(--mu);font-weight:700}
.hpr-p{font-family:${PF};font-weight:700;font-size:clamp(1.7rem,6vw,2.3rem);line-height:1.1;color:var(--ch)}
.hpr-u{font-size:.85rem;color:var(--mu)}
.holi-pnotes{list-style:none;padding:0;margin:18px 0 0;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.holi-pnotes li{background:rgba(255,255,255,.8);border-radius:999px;padding:6px 12px;font-size:.82rem;color:#4a3d27}
.holi-price-cta{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:22px}
@media (max-width:479px){.holi-price-cta .holi-btn{flex:1 1 100%}}
.holi-photosec .holi-photos .hp-0{grid-column:span 2;aspect-ratio:16/10}
@media (max-width:639px){.holi-photosec .holi-photos .hp-5{display:none}}
@media (min-width:640px){.holi-photosec .holi-photos .hp-0{grid-column:span 2;grid-row:span 2;aspect-ratio:auto}}
.holi-h4{font-family:${PF};font-size:1.05rem;margin:20px 0 10px}
.holi-crosses svg{background:#B8A98A!important}

/* Included / good to know */
.holi-two{display:grid;gap:16px}
@media (min-width:820px){.holi-two{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}}
.holi-card{background:#fff;border-radius:22px;padding:24px;min-width:0}
.holi-card-alt{background:#FFF4E2}
.holi-ticks,.holi-bullets{list-style:none;padding:0;margin:0;display:grid;gap:10px}
.holi-ticks li{display:flex;gap:10px;align-items:flex-start;line-height:1.5}
.holi-ticks svg{flex:0 0 auto;margin-top:3px;color:#fff;background:var(--gr);border-radius:50%;padding:2px}
.holi-bullets li{position:relative;padding-left:20px;line-height:1.6;color:#4a3d27}
.holi-bullets li::before{content:"";position:absolute;left:0;top:.6em;width:9px;height:9px;border-radius:50%;background:var(--pk)}
.holi-bullets li:nth-child(4n+2)::before{background:var(--yl)}.holi-bullets li:nth-child(4n+3)::before{background:var(--gr)}.holi-bullets li:nth-child(4n+4)::before{background:var(--bl)}
.holi-more{margin:16px 0 0;font-size:.92rem;line-height:1.6}
.holi-more a{color:var(--pk);font-weight:600}

/* Photos */
.holi-photos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
@media (min-width:640px){.holi-photos{grid-template-columns:repeat(3,minmax(0,1fr))}}
.hp{position:relative;aspect-ratio:4/5;border-radius:16px;overflow:hidden}

/* Around Holi */
.holi-around{display:grid;gap:16px}
@media (min-width:720px){.holi-around{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}}
.ha{display:flex;flex-direction:column;background:#fff;border-radius:20px;overflow:hidden;text-decoration:none;color:inherit;min-width:0;transition:transform .15s ease}
.ha:hover{transform:translateY(-2px)}
.ha-img{position:relative;aspect-ratio:16/10}
.ha-body{padding:16px 18px 20px;display:flex;flex-direction:column;gap:6px}
.ha-when{font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:var(--pk);font-weight:700}
.ha h3{font-family:${PF};font-size:1.2rem;margin:0}
.ha p{margin:0;color:#4a3d27;line-height:1.55;font-size:.92rem}
.ha-link{display:inline-flex;align-items:center;gap:6px;color:var(--or);font-weight:700;font-size:.88rem;margin-top:4px}

.holi-guests{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:20px}
@media (min-width:640px){.holi-guests{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}}
@media (max-width:639px){.holi-guests .hg:nth-child(3){display:none}}
.hg{margin:0;min-width:0}
.hg-img{position:relative;aspect-ratio:4/5;border-radius:16px;overflow:hidden}
.hg figcaption{font-size:.8rem;color:var(--mu);margin-top:6px}

/* FAQ */
.holi-faq{max-width:860px}

/* Final CTA */
.holi-final{position:relative;overflow:hidden;background:linear-gradient(120deg,#C2136A,#E5197D 35%,#FF8C00 75%,#FFB300);color:#fff;padding-block:clamp(56px,9vw,96px)}
.holi-final .holi-clouds .c{opacity:.35}
.holi-final-in{position:relative;z-index:1;text-align:center;display:flex;flex-direction:column;align-items:center}
.holi-final h2{font-family:${PF};font-size:clamp(1.7rem,5vw,3rem);line-height:1.12;margin:0 0 12px;max-width:18ch;text-wrap:balance}
.holi-final p{margin:0 0 24px;opacity:.95;line-height:1.6;max-width:56ch}
.holi-final-ctas{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;width:100%}
@media (max-width:479px){.holi-final-ctas .holi-btn{flex:1 1 100%}}

/* Sticky mobile bar */
.holi-bar{position:fixed;left:max(12px,env(safe-area-inset-left,0px));right:max(12px,env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:60;
  display:flex;align-items:center;gap:10px;background:var(--ch);color:#fff;border-radius:999px;padding:8px 8px 8px 18px;box-shadow:0 12px 30px -10px rgba(0,0,0,.5);
  transform:translateY(140%);transition:transform .25s ease}
.holi-show-bar .holi-bar{transform:none}
.holi-bar-txt{display:flex;flex-direction:column;line-height:1.15;min-width:0;flex:1}
.holi-bar-txt strong{color:var(--yl);font-size:.95rem}
.holi-bar-txt span{font-size:.75rem;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.holi-bar-book{background:linear-gradient(90deg,var(--pk),var(--or));color:#fff;text-decoration:none;font-weight:700;border-radius:999px;padding:0 22px;min-height:44px;display:grid;place-items:center}
.holi-bar-wa{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#25D366;color:#fff;flex:0 0 auto}
@media (min-width:768px){.holi-bar{display:none}}
@media (max-width:767px){.holi-final{padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))}}
`;
