"use client";
import { useEffect, useState } from "react";

/* Days left until Holi, counted in India time. Renders nothing until mounted
   so the server and client HTML always match. */
export function HoliCountdown({ date, lang = "en" }) {
  const [days, setDays] = useState(null);
  useEffect(() => {
    const target = new Date(`${date}T00:00:00+05:30`).getTime();
    const tick = () => setDays(Math.ceil((target - Date.now()) / 86400000));
    tick();
    const id = setInterval(tick, 3600000);
    return () => clearInterval(id);
  }, [date]);
  if (days === null) return <span className="holi-count" aria-hidden="true">&nbsp;</span>;
  if (lang === "es") {
    if (days > 1) return <span className="holi-count">Faltan <strong>{days}</strong> días para Holi</span>;
    if (days === 1) return <span className="holi-count">Falta <strong>1</strong> día para Holi</span>;
    if (days === 0) return <span className="holi-count">¡Feliz Holi! Es hoy</span>;
    return <span className="holi-count">Holi 2027 ya pasó. Pregúntanos por Holi 2028</span>;
  }
  if (days > 1) return <span className="holi-count"><strong>{days}</strong> days to Holi</span>;
  if (days === 1) return <span className="holi-count"><strong>1</strong> day to Holi</span>;
  if (days === 0) return <span className="holi-count">Happy Holi! It is today</span>;
  return <span className="holi-count">Holi 2027 has passed. Ask us about Holi 2028</span>;
}

/* Shows the sticky mobile booking bar once the hero buttons scroll out of view. */
export function HoliBarWatcher() {
  useEffect(() => {
    const root = document.documentElement;
    const anchor = document.querySelector(".holi-hero-ctas");
    if (!anchor || !("IntersectionObserver" in window)) {
      root.classList.add("holi-show-bar");
      return () => root.classList.remove("holi-show-bar");
    }
    const io = new IntersectionObserver(([e]) => {
      root.classList.toggle("holi-show-bar", !e.isIntersecting && e.boundingClientRect.top < 0);
    });
    io.observe(anchor);
    return () => { io.disconnect(); root.classList.remove("holi-show-bar"); };
  }, []);
  return null;
}
