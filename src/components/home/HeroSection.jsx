import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

/* Hero image — Raah's own photo on Cloudinary. Cloudinary serves resized,
   compressed versions (f_auto, q_auto, w_), so phones download a small file. */
const HERO_PATH = "v1791788867/raah-india/experiences/ridge-and-ramparts/amer-fort-reflection-maota-lake.webp";
const heroUrl = (w) => `https://res.cloudinary.com/inttzt45/image/upload/f_auto,q_auto,w_${w}/${HERO_PATH}`;
const HERO_SRCSET = [640, 960, 1280, 1920].map((w) => `${heroUrl(w)} ${w}w`).join(", ");

/* Entrance animation runs in CSS (no JavaScript wait) and only moves the text —
   it never hides it — so the heading is visible on the first paint. */
const up = (delay) => ({ animationDelay: `${delay}ms` });

export default function HeroSection() {
  return (
    <>
      <style>{`
        @keyframes heroUp { from { transform: translateY(28px); } to { transform: translateY(0); } }
        @keyframes heroFadeSoft { from { opacity: 0; } to { opacity: 0.6; } }
        .hero-up { animation: heroUp 0.9s ease both; }
        .hero-scroll { opacity: 0; animation: heroFadeSoft 1s ease 1.2s forwards; }
        @media (prefers-reduced-motion: reduce) {
          .hero-up { animation: none; }
          .hero-scroll { animation: none; opacity: 0.6; }
        }

        .h-cta1 {
          background: linear-gradient(135deg, #FF8C00 0%, #E07800 60%, #C45E00 100%) !important;
          background-size: 200% 100% !important;
          background-position: 100% 0 !important;
          color: #FFFFFF !important;
          border-radius: 9999px !important;
          box-shadow: 0 4px 20px rgba(255,140,0,0.40);
          transition: background-position 0.4s ease, box-shadow 0.4s ease, transform 0.3s ease !important;
        }
        .h-cta1:hover, .h-cta1:focus-visible {
          background-position: 0% 0 !important;
          color: #FFFFFF !important;
          box-shadow: 0 8px 32px rgba(255,140,0,0.55) !important;
          transform: translateY(-2px) !important;
        }
        .h-cta1:active { transform: translateY(0px) !important; }

        .h-cta2 {
          background: rgba(255,255,255,0.08) !important;
          color: #FFFFFF !important;
          border: 1.5px solid rgba(255,255,255,0.45) !important;
          border-radius: 9999px !important;
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          box-shadow: 0 2px 12px rgba(0,0,0,0.15);
          transition: background 0.35s ease, border-color 0.35s ease,
                      box-shadow 0.35s ease, transform 0.3s ease !important;
        }
        .h-cta2:hover, .h-cta2:focus-visible {
          background: rgba(255,255,255,0.18) !important;
          border-color: rgba(255,255,255,0.85) !important;
          color: #FFFFFF !important;
          box-shadow: 0 8px 28px rgba(0,0,0,0.22) !important;
          transform: translateY(-2px) !important;
        }
        .h-cta2:active { transform: translateY(0px) !important; }

        .h-tags {
          flex-wrap: wrap;
          gap: 20px;
          margin-top: 44px;
        }
        @media (max-width: 480px) {
          .h-tags { gap: 12px; margin-top: 32px; }
          .h-tag-text { font-size: 0.68rem !important; }
        }

        .hero-content-pad {
          padding: clamp(56px,7vh,80px) 20px clamp(100px,12vh,130px);
        }
        @media (max-width: 767px) {
          /* Mobile: keep the whole hero, including the trust line, inside the first screen */
          .hero-content-pad { padding: 24px 20px 64px; }
          .h-kicker { display: none !important; }
          .h-title { margin-bottom: 14px !important; }
          .h-desc { margin-bottom: 24px !important; font-size: 0.95rem !important; line-height: 1.65 !important; }
          .h-ctas { flex-direction: column; gap: 12px !important; }
          .h-ctas a { justify-content: center; padding: 14px 24px !important; }
          .h-trust { margin-top: 18px !important; font-size: 0.82rem !important; }
          .h-es {
            display: inline-flex; margin-top: 10px; padding: 6px 14px;
            border: 1px solid rgba(255,216,155,0.7); border-radius: 9999px;
            text-decoration: none !important; background: rgba(20,10,0,0.25);
          }
        }

        .h-holi {
          display: inline-flex; align-items: center; gap: 10px;
          max-width: 100%;
          margin-bottom: 22px;
          padding: 7px 14px 7px 7px;
          border-radius: 9999px;
          background: rgba(20,10,0,0.45);
          border: 1px solid rgba(255,216,155,0.65);
          color: #FFFFFF; text-decoration: none;
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 0.85rem; font-weight: 600; line-height: 1.3;
          backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .h-holi:hover { border-color: #FF8C00; background: rgba(20,10,0,0.6); }
        .h-holi:focus-visible { outline: 2px solid #FF8C00; outline-offset: 3px; }
        .h-holi-tag {
          flex-shrink: 0;
          padding: 3px 9px; border-radius: 9999px;
          background: linear-gradient(90deg, #C2185B, #FF8C00);
          font-size: 0.62rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
        }
        .h-holi-short { display: none; }
        @media (max-width: 767px) {
          .h-holi { margin-bottom: 14px; font-size: 0.78rem; }
          .h-holi-long { display: none; }
          .h-holi-short { display: inline; white-space: nowrap; }
        }

        .hero-bottom-overlay {
          background: linear-gradient(to top, rgba(20,10,0,0.62) 0%, transparent 60%);
        }
        @media (min-width: 768px) {
          .hero-bottom-overlay {
            background: linear-gradient(to top, rgba(20,10,0,0.55) 0%, transparent 40%);
          }
        }

        .hero-merge-fade {
          height: 90px;
          background: linear-gradient(to top, #FFFDE7 0%, rgba(255,253,231,0.85) 28%, rgba(255,253,231,0.35) 60%, transparent 100%);
        }
        @media (min-width: 768px) {
          .hero-merge-fade {
            height: 160px;
            background: linear-gradient(to top, #FFFDE7 0%, rgba(255,253,231,0.85) 30%, rgba(255,253,231,0.4) 65%, transparent 100%);
          }
        }
      `}</style>

      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: "80px" }}>

        <div style={{ position: "absolute", inset: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroUrl(1280)}
            srcSet={HERO_SRCSET}
            sizes="100vw"
            alt="Amber Fort reflected in Maota Lake, Jaipur"
            fetchPriority="high"
            decoding="async"
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              objectFit: "cover",
              objectPosition: "center 8%",
            }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(20,10,0,0.78) 0%, rgba(20,10,0,0.42) 55%, rgba(20,10,0,0.2) 100%)" }} />
          <div className="hero-bottom-overlay" style={{ position: "absolute", inset: 0 }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 15% 60%, rgba(255,140,0,0.12) 0%, transparent 55%)" }} />
        </div>

        <div style={{ position: "relative", zIndex: 10, maxWidth: "1320px", margin: "0 auto", width: "100%" }} className="inner-pad hero-content-pad">
          <div style={{ maxWidth: "700px" }}>

            <div className="hero-up h-kicker" style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px", ...up(100) }}>
              <div style={{ width: "32px", height: "1px", background: "#F5A623" }} />
              <span style={{ fontFamily: "DM Sans, system-ui, sans-serif", fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#F5A623", fontWeight: 600 }}>
                Jaipur · Rajasthan · Curated Walking Experiences
              </span>
            </div>

            <Link href="/experiences/holi-with-a-local-family-jaipur" className="hero-up h-holi" style={{ ...up(160) }}>
              <span className="h-holi-tag">New</span>
              <span className="h-holi-long">Holi 2027 with a Local Family · 22 March</span>
              <span className="h-holi-short">Holi 2027 with a local family</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>

            <p className="hero-up h-title" style={{ fontFamily: "Fraunces, Georgia, serif", fontWeight: 700, fontSize: "clamp(2.6rem,8vw,7.5rem)", lineHeight: 1.05, color: "#FFFFFF", marginBottom: "24px", ...up(220) }}>
              Raah India<br />
              <em style={{ color: "#FF8C00", fontStyle: "italic", fontWeight: 600 }}>Experiences</em>
            </p>

            <h1 className="hero-up" style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: "clamp(1.1rem,2.2vw,1.5rem)", color: "rgba(255,255,255,0.88)", lineHeight: 1.65, marginBottom: "10px", fontStyle: "italic", fontWeight: 400, ...up(360) }}>
              Curated Walking Tours &amp; Cultural Experiences in Jaipur
            </h1>
            <p className="hero-up h-desc" style={{ fontFamily: "DM Sans, system-ui, sans-serif", fontSize: "1rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.75, marginBottom: "40px", maxWidth: "540px", fontWeight: 300, ...up(440) }}>
              Walk slowly through Jaipur&apos;s stories, rituals, flavours, forts, markets, and hidden corners — with someone who calls this city home.
            </p>

            <div className="hero-up h-ctas" style={{ display: "flex", flexWrap: "wrap", gap: "14px", ...up(560) }}>
              <Link href="/experiences" className="h-cta1"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "10px",
                  padding: "15px 34px",
                  fontFamily: "DM Sans, system-ui, sans-serif",
                  fontSize: "0.82rem", fontWeight: 700,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                Explore Experiences <ArrowRight size={15} />
              </Link>
              <Link href="/contact" className="h-cta2"
                style={{
                  display: "inline-flex", alignItems: "center",
                  padding: "15px 34px",
                  fontFamily: "DM Sans, system-ui, sans-serif",
                  fontSize: "0.82rem", fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Book Your Experience
              </Link>
            </div>

            <p className="hero-up h-trust" style={{ fontFamily: "DM Sans, system-ui, sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.85)", marginTop: "22px", lineHeight: 1.6, ...up(640) }}>
              Government-approved local guide · English &amp; Spanish · Max 8 guests ·{" "}
              <Link href="/tours-en-espanol" lang="es" className="h-es" style={{ color: "#FFD89B", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }}>
                Tours en español
              </Link>
            </p>

            <div className="hidden md:flex h-tags hero-up" style={{ ...up(700) }}>
              {["Small Groups Only", "No Forced Shopping", "Local Storytelling", "Slow Travel"].map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                  <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#F5A623", flexShrink: 0 }} />
                  <span className="h-tag-text" style={{
                    fontFamily: "DM Sans, system-ui, sans-serif",
                    fontSize: "15px",
                    fontWeight: 900,
                    color: "#000000",
                    letterSpacing: "0.04em",
                    whiteSpace: "nowrap",
                  }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="hidden md:flex hero-scroll"
          style={{ position: "absolute", bottom: "36px", left: "50%", transform: "translateX(-50%)", flexDirection: "column", alignItems: "center", gap: "6px" }}
        >
          <span style={{ fontFamily: "DM Sans, system-ui, sans-serif", fontSize: "0.58rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>Scroll</span>
          <ChevronDown size={16} style={{ color: "#F5A623", animation: "bounce 2s infinite" }} />
        </div>

        <div className="hero-merge-fade" style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          pointerEvents: "none",
        }} />
      </section>
    </>
  );
}