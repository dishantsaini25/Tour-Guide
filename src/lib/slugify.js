// Turns a label like "The Farm & Fire" into "the-farm-fire".
// Used for clean /contact?experience= links and for matching them back.
export function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
