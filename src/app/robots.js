// ── Production base URL ───────────────────────────────────────────
// Keep in sync with app/sitemap.js
const BASE_URL = "https://www.raahexperiences.in";

// AI search and assistant crawlers, listed by name so it is clear they
// are welcome. "*" already allows them; this list documents the choice
// and keeps /api/ closed for each one.
const AI_CRAWLERS = [
  "OAI-SearchBot",     // ChatGPT search
  "ChatGPT-User",      // ChatGPT opening a link for a user
  "GPTBot",            // OpenAI
  "PerplexityBot",     // Perplexity search
  "Perplexity-User",
  "Claude-SearchBot",  // Claude search
  "Claude-User",
  "ClaudeBot",
  "Google-Extended",   // Gemini
  "Applebot-Extended", // Apple Intelligence
];

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Disallow internal API routes — not public pages
        disallow: "/api/",
      },
      {
        userAgent: AI_CRAWLERS,
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
