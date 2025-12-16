/**
 * runHarvester.cjs
 * --------------------------------------------------
 * Wraps the full MASSIVE HARVESTER inside safe
 * error-handled logic so the CLI never crashes.
 */

const harvester = require("../scrapers/harvester/harvester.cjs");

module.exports = async function runHarvester() {
    try {
        console.log("🚀 Starting Massive Harvester...");
        await harvester();
        console.log("\n🎯 Harvester finished successfully.\n");
    } catch (err) {
        console.log("\n❌ HARVESTER FAILED:", err.message);
    }
};
