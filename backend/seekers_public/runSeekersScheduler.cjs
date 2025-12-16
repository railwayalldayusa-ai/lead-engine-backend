const runOnce = require("./runSeekersOnce.cjs");

const INTERVAL_MINUTES = 60;   // change later if needed
const SLEEP_MS = INTERVAL_MINUTES * 60 * 1000;

console.log("=== SEEKER SCHEDULER STARTED ===");
console.log("Interval (minutes):", INTERVAL_MINUTES);

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

(async () => {
  while (true) {
    console.log(">> Running homeowner seeker scrape...");
    try {
      await runOnce();
      console.log(">> Run complete.");
    } catch (e) {
      console.error("Run error:", e.message);
    }

    console.log(">> Sleeping...");
    await sleep(SLEEP_MS);
  }
})();
