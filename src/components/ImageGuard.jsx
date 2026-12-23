"use client";
// Discourages casual copying of Raah's photos: blocks the right-click menu
// and dragging on images only. Text, links and the rest of the page work
// as normal. This is a deterrent, not full protection (screenshots still work).
import { useEffect } from "react";

const isImage = (el) =>
  el instanceof Element && (el.tagName === "IMG" || el.tagName === "PICTURE" || el.closest("picture"));

export default function ImageGuard() {
  useEffect(() => {
    const block = (e) => {
      if (isImage(e.target)) e.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);
  return null;
}
