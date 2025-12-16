/**
 * PACK 6 — BUYER ACQUISITION
 * Google Places → Roofing Contractors
 */
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

console.log("[PACK 6] Buyer acquisition starting…");

const runGoogleBuyers = require("./buyers/google/google-buyers.scraper.cjs");

(async () => {
  try {
    await runGoogleBuyers();
  } catch (e) {
    console.error("[PACK 6] FAILED:", e.message);
  }
})();
