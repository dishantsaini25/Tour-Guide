// /llms.txt — a plain-text guide to the site for AI assistants and search.
// Built from the same data as the pages, so it stays in sync on every deploy.
import { experiences } from "@/data/experiences";
import { journalArticles } from "@/data/journal";

export const dynamic = "force-static";

const BASE = "https://www.raahexperiences.in";

function line(title, path, note) {
  return `- [${title}](${BASE}${path})${note ? `: ${note}` : ""}`;
}

export function GET() {
  const tours = experiences.map((e) =>
    line(e.title, `/experiences/${e.slug}`, [e.duration, e.tagline].filter(Boolean).join(". "))
  );
  const byDate = (a, b) => (b.datePublished || "").localeCompare(a.datePublished || "");
  const en = journalArticles.filter((a) => (a.lang || "en") === "en").sort(byDate);
  const es = journalArticles.filter((a) => a.lang === "es").sort(byDate);

  const text = `# Raah India Experiences

> Small-group and private walking tours and cultural experiences in Jaipur, Rajasthan, India, personally guided by Shobhit Sankhla, a government-approved tour guide. Tours run in English and in Spanish.

Raah India Experiences (raahexperiences.in) is based in Jaipur. Its founder, Shobhit Sankhla, holds a Jaipur Regional Level Government Approved Tour Guide licence and the Pan India Incredible India Tour Guide (IITG) certification, and guides in English and Spanish. Tours focus on the old walled city, Amber, local crafts, food and everyday life in Jaipur.

## Main pages

${line("Home", "/", "Jaipur city tours and heritage walks")}
${line("All experiences", "/experiences")}
${line("Jaipur walking tours", "/jaipur-walking-tours")}
${line("Tours in Spanish (Tours en español)", "/tours-en-espanol", "every experience is available with a Spanish-speaking guide")}
${line("Holi with a local family in Jaipur", "/experiences/holi-with-a-local-family-jaipur")}
${line("Holi en Jaipur con una familia local (español)", "/experiences/holi-en-jaipur")}
${line("About Shobhit Sankhla", "/about")}
${line("FAQ", "/faq")}
${line("Contact and booking", "/contact")}

## Experiences

${tours.join("\n")}

## Journal (English)

${en.map((a) => line(a.title, `/journal/${a.slug}`)).join("\n")}

## Journal (Español)

${es.map((a) => line(a.title, `/journal/${a.slug}`)).join("\n")}

## Contact

- Email: contact@raahexperiences.in
- Booking enquiries: ${BASE}/contact
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
