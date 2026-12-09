"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { journalArticles } from "@/data/journal";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import { cloudImg } from "@/lib/cloudinaryImage";

const PF = "Fraunces, Georgia, serif";
const IN = "DM Sans, system-ui, sans-serif";
const OR = "#FF8C00", GO = "#F5A623";
const CH = "#1A1209", MU = "#6B5B2E";

/* ── Secondary card ── */
function JournalCard({ article }) {
  return (
    <Link href={`/journal/${article.slug}`} className="jcard"
      aria-label={`Read: ${article.title}`} style={{ cursor: "pointer", textDecoration: "none" }}
    >
      <div className="jcard-img-wrap">
        <Image src={cloudImg(article.image)} alt={article.title} fill
          className="object-cover object-center jcard-img" sizes="(max-width:560px) 92vw, (max-width:860px) 46vw, (max-width:1100px) 31vw, 25vw"
          onError={(e) => { e.currentTarget.src = "/images/placeholder.jpg"; }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(20,10,0,0.55) 0%,transparent 55%)" }} />
      </div>
      <div className="jcard-body">
        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontFamily: IN, fontSize: "0.63rem", color: "#9C8550", marginBottom: "9px" }}>
          <Clock size={10} style={{ color: OR }} />{article.readTime}
        </span>
        <h3 style={{ fontFamily: PF, fontSize: "1.06rem", fontWeight: 700, color: CH, lineHeight: 1.25, marginBottom: "7px" }}>{article.title}</h3>
        <div style={{ width: "22px", height: "2px", background: `linear-gradient(to right,${OR},${GO})`, borderRadius: "2px", marginBottom: "9px" }} />
        <p style={{ fontFamily: IN, fontSize: "0.82rem", color: MU, lineHeight: 1.72, fontWeight: 300, marginBottom: "14px", flex: 1 }}>{article.excerpt}</p>
        <div style={{ marginTop: "auto" }}>
          <span className="jcard-readmore">Read More <ArrowRight size={11} /></span>
        </div>
      </div>
    </Link>
  );
}

/* ── Vertical card grid — 4 / 3 / 2 / 1 columns; all cards stay in the HTML, "Show more" only reveals them ── */
const INITIAL_VISIBLE = 12;

function CardGrid({ articles }) {
  const [showAll, setShowAll] = useState(false);
  const hiddenCount = Math.max(articles.length - INITIAL_VISIBLE, 0);

  return (
    <div>
      <div className="jgrid">
        {articles.map((a, i) => (
          <div key={a.slug} className={!showAll && i >= INITIAL_VISIBLE ? "jgrid-item jgrid-hidden" : "jgrid-item"}>
            <JournalCard article={a} />
          </div>
        ))}
      </div>

      {hiddenCount > 0 && (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "32px" }}>
          <button type="button" className="jcta" onClick={() => setShowAll(v => !v)} aria-expanded={showAll}>
            {showAll ? "Show fewer stories" : `Show all ${articles.length} stories`} <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

/* ── Featured cycler — auto-slides, swipe on mobile, NO dots/arrows ── */
function FeaturedCycler({ articles }) {
  const [idx, setIdx]   = useState(() => Math.floor(Math.random() * articles.length));
  const [fade, setFade] = useState(true);
  const timerRef        = useRef(null);
  const touchX          = useRef(null);

  const goTo = useCallback((next) => {
    setFade(false);
    setTimeout(() => { setIdx(next); setFade(true); }, 300);
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(() => goTo((idx + 1) % articles.length), 6000);
    return () => clearInterval(timerRef.current);
  }, [idx, articles.length, goTo]);

  const swipeStart = (e) => { touchX.current = e.touches[0].clientX; };
  const swipeEnd   = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 44) {
      clearInterval(timerRef.current);
      goTo(dx < 0
        ? (idx + 1) % articles.length
        : (idx - 1 + articles.length) % articles.length);
    }
    touchX.current = null;
  };

  const article  = articles[idx];

  return (
    <div style={{ marginBottom: "52px" }}>
      <div style={{ marginBottom: "20px" }}>
        <p style={{ fontFamily: IN, fontSize: "0.6rem", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 700, color: OR, marginBottom: "6px" }}>
          Featured Stories
        </p>
        <div style={{ width: "32px", height: "2px", background: `linear-gradient(to right,${OR},${GO})`, borderRadius: "2px" }} />
      </div>

      <div
        onTouchStart={swipeStart} onTouchEnd={swipeEnd}
        style={{ opacity: fade ? 1 : 0, transform: fade ? "translateY(0)" : "translateY(8px)", transition: "opacity 0.3s ease, transform 0.3s ease" }}
      >
        <Link href={`/journal/${article.slug}`} className="jc-featured-grid" style={{ cursor: "pointer", textDecoration: "none" }}>
          <div className="jc-featured-img">
            <Image src={cloudImg(article.image)} alt={article.title} fill
              className="object-cover object-center jc-featured-img-inner"
              sizes="(max-width:767px) 100vw, 50vw" priority
              onError={(e) => { e.currentTarget.src = "/images/placeholder.jpg"; }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(15,8,0,0.65) 0%,rgba(15,8,0,0.05) 60%,transparent 100%)" }} />
          </div>

          <div className="jc-featured-body">
            <div style={{ marginBottom: "12px" }}>
              <span style={{
                background: "rgba(255,140,0,0.10)", border: "1px solid rgba(255,140,0,0.22)",
                borderRadius: "9999px", padding: "3px 12px",
                fontFamily: IN, fontSize: "0.58rem", fontWeight: 700,
                letterSpacing: "0.12em", textTransform: "uppercase", color: OR,
              }}>Story {idx + 1} of {articles.length}</span>
            </div>
            <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "12px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontFamily: IN, fontSize: "0.64rem", color: "#9C8550" }}>
                <Clock size={10} style={{ color: OR }} />{article.readTime}
              </span>
              <span style={{ color: "#FFD89B" }}>·</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontFamily: IN, fontSize: "0.64rem", color: "#9C8550" }}>
                <BookOpen size={10} style={{ color: OR }} />The Raah Journal
              </span>
            </div>
            <h2 style={{ fontFamily: PF, fontSize: "clamp(1.3rem,2.6vw,1.9rem)", fontWeight: 700, color: CH, lineHeight: 1.2, marginBottom: "10px" }}>
              {article.title}
            </h2>
            <div style={{ width: "28px", height: "2px", background: `linear-gradient(to right,${OR},${GO})`, borderRadius: "2px", marginBottom: "12px" }} />
            <p style={{ fontFamily: IN, fontSize: "0.9rem", color: MU, lineHeight: 1.8, fontWeight: 300, marginBottom: "20px" }}>
              {article.excerpt}
            </p>
            <span className="jcta">
              Read Full Story <ArrowRight size={13} />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}

/* ── Main export ── */
export default function JournalClient() {
  return (
    <>
      <style>{`
        .jcard {
          background: linear-gradient(145deg,#FFFBF0 0%,#FFF7E4 100%);
          border: 1px solid rgba(255,216,155,0.55);
          border-radius: 20px; overflow: hidden;
          display: flex; flex-direction: column;
          box-shadow: 0 2px 12px rgba(255,140,0,0.07);
          transition: box-shadow 0.36s ease, transform 0.36s ease, border-color 0.36s ease;
          height: 100%;
        }
        .jcard:hover {
          box-shadow: 0 14px 40px rgba(255,140,0,0.16), 0 2px 8px rgba(0,0,0,0.05);
          transform: translateY(-5px); border-color: rgba(255,140,0,0.30);
        }
        .jcard-img-wrap { position:relative; height:180px; overflow:hidden; flex-shrink:0; }
        .jcard-img      { transition: transform 0.6s ease; }
        .jcard:hover .jcard-img { transform: scale(1.06); }
        .jcard-body     { padding:16px 18px 18px; display:flex; flex-direction:column; flex:1; }
        .jcard-readmore {
          display:inline-flex; align-items:center; gap:5px;
          font-family:'DM Sans',system-ui,sans-serif; font-size:0.7rem; font-weight:700;
          color:#FF8C00; letter-spacing:0.06em; text-transform:uppercase;
          transition: gap 0.2s ease;
        }
        .jcard:hover .jcard-readmore { gap:8px; }

        .jgrid {
          display:grid; gap:22px;
          grid-template-columns:repeat(4, minmax(0, 1fr));
        }
        @media (max-width:1100px) { .jgrid { grid-template-columns:repeat(3, minmax(0, 1fr)); } }
        @media (max-width:860px)  { .jgrid { grid-template-columns:repeat(2, minmax(0, 1fr)); } }
        @media (max-width:560px)  { .jgrid { grid-template-columns:1fr; gap:16px; } }
        .jgrid-hidden { display:none; }

        @media (max-width:767px) {
          .jcard-img-wrap { height: 150px !important; }
          .jcard-body     { padding: 13px 14px 14px !important; }
          .jcard h3       { font-size: 0.96rem !important; }
          .jcard p        { font-size: 0.78rem !important; }
          .jcard-readmore { font-size: 0.65rem !important; }
        }

        .jc-featured-grid {
          display:grid; grid-template-columns:1fr; gap:0;
          border-radius:22px; overflow:hidden;
          border:1px solid rgba(255,216,155,0.55);
          box-shadow:0 4px 22px rgba(255,140,0,0.10);
          background:linear-gradient(145deg,#FFFBF0 0%,#FFF7E4 100%);
          transition:box-shadow 0.36s ease, transform 0.36s ease;
        }
        .jc-featured-grid:hover { box-shadow:0 16px 48px rgba(255,140,0,0.18); transform:translateY(-3px); }
        @media (min-width:768px) {
          .jc-featured-grid { grid-template-columns:1fr 1fr; }
          .jc-featured-img  { height:100% !important; min-height:280px; }
        }
        .jc-featured-img {
          position:relative; height:200px; overflow:hidden; flex-shrink:0;
        }
        @media (max-width:767px) { .jc-featured-img { height:185px !important; } }
        .jc-featured-body { padding:24px 22px; display:flex; flex-direction:column; justify-content:center; }
        @media (min-width:768px) { .jc-featured-body { padding:30px 28px; } }
        .jc-featured-img-inner { transition:transform 0.65s ease; }
        .jc-featured-grid:hover .jc-featured-img-inner { transform:scale(1.04); }

        .jc-subscribe {
          background: linear-gradient(135deg,#FFFBF0 0%,#FFF3DC 100%);
          border:1px solid rgba(255,216,155,0.60);
          border-radius:24px;
          padding:52px 32px;
          text-align:center;
          margin-top:52px;
          box-shadow:0 2px 14px rgba(255,140,0,0.07);
          transition: box-shadow 0.40s ease, border-color 0.40s ease, background 0.40s ease, transform 0.36s ease;
        }
        .jc-subscribe:hover {
          background: linear-gradient(135deg,#FFF7E4 0%,#FFEDC0 100%);
          border-color:rgba(255,140,0,0.28);
          box-shadow:0 0 0 4px rgba(255,140,0,0.06), 0 16px 48px rgba(255,140,0,0.13);
          transform:translateY(-3px);
        }

        .jcta {
          display:inline-flex; align-items:center; gap:8px;
          padding:13px 30px;
          font-family:'DM Sans',system-ui,sans-serif;
          font-size:0.8rem; font-weight:700;
          letter-spacing:0.08em; text-transform:uppercase;
          text-decoration:none; color:#FFFFFF !important;
          border-radius:9999px;
          background:linear-gradient(135deg,#FF8C00 0%,#E07800 55%,#C45E00 100%);
          box-shadow:0 4px 16px rgba(255,140,0,0.30);
          transition:box-shadow 0.3s ease, transform 0.3s ease;
          border:none; cursor:pointer;
        }
        .jcta:hover,.jcta:focus-visible {
          color:#FFFFFF !important; transform:translateY(-2px) scale(1.03);
          box-shadow:0 0 0 4px rgba(255,140,0,0.14),0 0 24px rgba(255,140,0,0.50),0 10px 28px rgba(255,140,0,0.30) !important;
        }
        .jcta:active { transform:translateY(0) scale(1); }
        .jcta:focus-visible { outline:2px solid #FF8C00; outline-offset:3px; }
      `}</style>

      <FeaturedCycler articles={journalArticles} />

      <div style={{ marginBottom: "24px" }}>
        <p style={{ fontFamily: IN, fontSize: "0.6rem", letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 700, color: OR, marginBottom: "6px" }}>
          All Stories
        </p>
        <div style={{ width: "32px", height: "2px", background: `linear-gradient(to right,${OR},${GO})`, borderRadius: "2px" }} />
      </div>

      <CardGrid articles={journalArticles} />

      <div className="jc-subscribe">
        <p style={{ fontFamily: IN, fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 700, color: OR, marginBottom: "8px" }}>
          Stay Connected
        </p>
        <div style={{ width: "32px", height: "2px", background: OR, borderRadius: "2px", margin: "0 auto 20px" }} />
        <h2 style={{ fontFamily: PF, fontWeight: 700, fontSize: "clamp(1.5rem,3vw,2.1rem)", color: CH, lineHeight: 1.15, marginBottom: "12px" }}>
          New stories, when the<br />city gives them.
        </h2>
        <p style={{ fontFamily: IN, color: MU, fontSize: "0.9rem", maxWidth: "380px", margin: "0 auto 28px", lineHeight: 1.82, fontWeight: 300 }}>
          We write when we have something worth sharing — not on a schedule.
          Jaipur sets the pace.
        </p>
        <Link href="/contact" className="jcta">
          Get in Touch <ArrowRight size={14} />
        </Link>
      </div>
    </>
  );
}