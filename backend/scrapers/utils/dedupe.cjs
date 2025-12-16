/**
 * scrapers/utils/dedupe.cjs
 * ---------------------------------------------------------
 * Deterministic lead deduplication
 * - Normalizes description text
 * - Uses city + source + url fallback
 */

function normalize(text = "") {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

module.exports = function dedupe(leads = []) {
  const seen = new Map();
  const out = [];

  for (const lead of leads) {
    const key = [
      lead.city || "",
      normalize(lead.description || ""),
      lead.url || ""
    ].join("|");

    if (seen.has(key)) continue;

    seen.set(key, true);
    out.push(lead);
  }

  return out;
};
